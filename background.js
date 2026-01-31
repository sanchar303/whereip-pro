/**
 * WhereIP Pro - Background Service Worker
 * Handles message routing, storage management, and data persistence
 */

class WhereIPBackground {
  constructor() {
    this.config = {
      maxStorageSize: 100000,    // 100KB max storage
      cleanupThreshold: 90000,   // Cleanup at 90KB
      keepRecentChars: 50000     // Keep last 50KB when cleaning
    };

    this.messageQueue = [];
    this.isProcessing = false;

    this.init();
  }

  /**
   * Initialize background service
   */
  init() {
    // Listen for messages from content scripts
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      this.handleMessage(message, sender, sendResponse);
      return true; // Keep channel open for async response
    });

    // Handle extension installation/update
    chrome.runtime.onInstalled.addListener((details) => {
      this.handleInstall(details);
    });

    // Periodic cleanup (every 5 minutes)
    chrome.alarms.create('cleanup', { periodInMinutes: 5 });
    chrome.alarms.onAlarm.addListener((alarm) => {
      if (alarm.name === 'cleanup') {
        this.performCleanup();
      }
    });

    console.log('[WhereIP Pro] Background service initialized');
  }

  /**
   * Handle incoming messages
   */
  async handleMessage(message, sender, sendResponse) {
    try {
      switch (message.type) {
        case 'APPEND_STREAM':
          await this.appendToStream(message.text, message.metadata);
          sendResponse({ success: true });
          break;

        case 'GET_STREAM':
          const stream = await this.getStream();
          sendResponse({ success: true, data: stream });
          break;

        case 'CLEAR_STREAM':
          await this.clearStream();
          sendResponse({ success: true });
          break;

        case 'GET_STATS':
          const stats = await this.getStreamStats();
          sendResponse({ success: true, data: stats });
          break;

        default:
          sendResponse({ success: false, error: 'Unknown message type' });
      }
    } catch (error) {
      console.error('[WhereIP Pro] Error handling message:', error);
      sendResponse({ success: false, error: error.message });
    }
  }

  /**
   * Append text to global stream with efficient storage
   */
  async appendToStream(text, metadata = {}) {
    if (!text) return;

    try {
      // Get current stream
      const result = await chrome.storage.local.get({
        globalStream: "",
        streamMetadata: {
          lastUpdate: null,
          totalAppends: 0
        }
      });

      let updatedStream = result.globalStream + text;
      let updatedMetadata = result.streamMetadata;

      // Update metadata
      updatedMetadata.lastUpdate = Date.now();
      updatedMetadata.totalAppends = (updatedMetadata.totalAppends || 0) + 1;

      // Check size and cleanup if needed
      if (updatedStream.length > this.config.maxStorageSize) {
        console.log('[WhereIP Pro] Stream size exceeded, performing cleanup');
        updatedStream = this.trimStream(updatedStream);
      }

      // Save to storage
      await chrome.storage.local.set({
        globalStream: updatedStream,
        streamMetadata: updatedMetadata
      });

      // Log if in development
      if (this.isDevelopment()) {
        console.log(`[WhereIP Pro] Appended ${text.length} chars. Total: ${updatedStream.length}`);
      }

    } catch (error) {
      console.error('[WhereIP Pro] Error appending to stream:', error);
      
      // Handle quota exceeded error
      if (error.message.includes('QUOTA_BYTES')) {
        await this.handleQuotaExceeded();
      }
    }
  }

  /**
   * Trim stream to manageable size
   */
  trimStream(stream) {
    const newLength = this.config.keepRecentChars;
    const trimmed = stream.slice(-newLength);
    
    console.log(`[WhereIP Pro] Trimmed stream from ${stream.length} to ${trimmed.length} characters`);
    
    return `[... earlier content truncated ...]\n\n${trimmed}`;
  }

  /**
   * Get current stream
   */
  async getStream() {
    try {
      const result = await chrome.storage.local.get({ globalStream: "" });
      return result.globalStream;
    } catch (error) {
      console.error('[WhereIP Pro] Error getting stream:', error);
      return "";
    }
  }

  /**
   * Clear stream data
   */
  async clearStream() {
    try {
      await chrome.storage.local.set({
        globalStream: "",
        streamMetadata: {
          lastUpdate: null,
          totalAppends: 0
        }
      });
      console.log('[WhereIP Pro] Stream cleared');
    } catch (error) {
      console.error('[WhereIP Pro] Error clearing stream:', error);
      throw error;
    }
  }

  /**
   * Get stream statistics
   */
  async getStreamStats() {
    try {
      const result = await chrome.storage.local.get({
        globalStream: "",
        streamMetadata: {}
      });

      const stream = result.globalStream;
      const words = stream.trim().split(/\s+/).filter(w => w.length > 0);

      return {
        characters: stream.length,
        words: words.length,
        lastUpdate: result.streamMetadata.lastUpdate,
        totalAppends: result.streamMetadata.totalAppends || 0
      };
    } catch (error) {
      console.error('[WhereIP Pro] Error getting stats:', error);
      return {
        characters: 0,
        words: 0,
        lastUpdate: null,
        totalAppends: 0
      };
    }
  }

  /**
   * Handle quota exceeded error
   */
  async handleQuotaExceeded() {
    console.warn('[WhereIP Pro] Storage quota exceeded, performing emergency cleanup');
    
    try {
      const result = await chrome.storage.local.get({ globalStream: "" });
      const trimmed = this.trimStream(result.globalStream);
      
      await chrome.storage.local.set({
        globalStream: trimmed
      });
      
      console.log('[WhereIP Pro] Emergency cleanup completed');
    } catch (error) {
      console.error('[WhereIP Pro] Emergency cleanup failed:', error);
    }
  }

  /**
   * Periodic cleanup
   */
  async performCleanup() {
    try {
      const result = await chrome.storage.local.get({ globalStream: "" });
      const currentSize = result.globalStream.length;

      if (currentSize > this.config.cleanupThreshold) {
        console.log(`[WhereIP Pro] Performing scheduled cleanup (current size: ${currentSize})`);
        const trimmed = this.trimStream(result.globalStream);
        await chrome.storage.local.set({ globalStream: trimmed });
      }

      // Also check total storage usage
      const bytesInUse = await chrome.storage.local.getBytesInUse();
      console.log(`[WhereIP Pro] Storage usage: ${this.formatBytes(bytesInUse)}`);

    } catch (error) {
      console.error('[WhereIP Pro] Cleanup error:', error);
    }
  }

  /**
   * Handle extension installation/update
   */
  async handleInstall(details) {
    if (details.reason === 'install') {
      console.log('[WhereIP Pro] Extension installed');
      
      // Initialize storage with defaults
      await chrome.storage.local.set({
        globalStream: "",
        streamMetadata: {
          lastUpdate: null,
          totalAppends: 0
        },
        captureEnabled: true,
        excludedDomains: []
      });

      // Open welcome page or instructions (optional)
      // chrome.tabs.create({ url: 'welcome.html' });

    } else if (details.reason === 'update') {
      console.log(`[WhereIP Pro] Extension updated to version ${chrome.runtime.getManifest().version}`);
    }
  }

  /**
   * Format bytes for display
   */
  formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }

  /**
   * Check if running in development mode
   */
  isDevelopment() {
    return !('update_url' in chrome.runtime.getManifest());
  }
}

// Initialize background service
const whereIPBackground = new WhereIPBackground();

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = WhereIPBackground;
}