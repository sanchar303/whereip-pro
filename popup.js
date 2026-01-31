/**
 * WhereIP Pro - Popup Controller
 * Handles UI interactions, IP data fetching, and stream management
 */

class WhereIPPopup {
  constructor() {
    this.elements = {
      ip: document.getElementById('ip'),
      loc: document.getElementById('loc'),
      isp: document.getElementById('isp'),
      country: document.getElementById('country'),
      stream: document.getElementById('stream-container'),
      charCount: document.getElementById('char-count'),
      wordCount: document.getElementById('word-count'),
      lastUpdate: document.getElementById('last-update'),
      copyBtn: document.getElementById('copyStream'),
      downloadBtn: document.getElementById('downloadStream'),
      clearBtn: document.getElementById('clearStream'),
      toast: document.getElementById('toast')
    };

    this.updateInterval = null;
    this.ipData = null;
    
    this.init();
  }

  /**
   * Initialize the popup
   */
  async init() {
    await this.loadIPData();
    this.setupEventListeners();
    this.startStreamUpdates();
    this.setupClickToCopy();
  }

  /**
   * Load IP information with fallback and caching
   */
  async loadIPData() {
    try {
      // Check cache first (valid for 1 hour)
      const cached = await this.getCachedIPData();
      if (cached && this.isCacheValid(cached.timestamp)) {
        this.displayIPData(cached.data);
        return;
      }

      // Primary API: ipwho.is
      try {
        const response = await fetch('https://ipwho.is/', {
          method: 'GET',
          headers: { 'Accept': 'application/json' }
        });

        if (!response.ok) throw new Error('Primary API failed');
        
        const data = await response.json();
        
        if (data.success) {
          this.ipData = data;
          this.cacheIPData(data);
          this.displayIPData(data);
          return;
        }
      } catch (primaryError) {
        console.warn('Primary API failed, trying fallback:', primaryError);
      }

      // Fallback API: ipapi.co
      try {
        const response = await fetch('https://ipapi.co/json/', {
          method: 'GET',
          headers: { 'Accept': 'application/json' }
        });

        if (!response.ok) throw new Error('Fallback API failed');
        
        const data = await response.json();
        
        // Transform to consistent format
        const transformedData = {
          ip: data.ip,
          city: data.city,
          region: data.region,
          country: data.country_name,
          country_code: data.country_code,
          org: data.org,
          success: true
        };

        this.ipData = transformedData;
        this.cacheIPData(transformedData);
        this.displayIPData(transformedData);
      } catch (fallbackError) {
        console.error('Both APIs failed:', fallbackError);
        this.displayIPError();
      }

    } catch (error) {
      console.error('Fatal error loading IP data:', error);
      this.displayIPError();
    }
  }

  /**
   * Display IP data in the UI
   */
  displayIPData(data) {
    this.elements.ip.textContent = data.ip || 'Unknown';
    this.elements.ip.classList.remove('loading', 'error');

    const location = data.city && data.country_code 
      ? `${data.city}, ${data.country_code}`
      : data.country_code || 'Unknown';
    this.elements.loc.textContent = location;
    this.elements.loc.classList.remove('loading', 'error');

    this.elements.isp.textContent = data.org || data.isp || 'Unknown';
    this.elements.isp.classList.remove('loading', 'error');

    this.elements.country.textContent = data.country || 'Unknown';
    this.elements.country.classList.remove('loading', 'error');
  }

  /**
   * Display error state
   */
  displayIPError() {
    const errorMsg = 'Failed to load';
    
    this.elements.ip.textContent = errorMsg;
    this.elements.ip.classList.remove('loading');
    this.elements.ip.classList.add('error');

    this.elements.loc.textContent = errorMsg;
    this.elements.loc.classList.remove('loading');
    this.elements.loc.classList.add('error');

    this.elements.isp.textContent = errorMsg;
    this.elements.isp.classList.remove('loading');
    this.elements.isp.classList.add('error');

    this.elements.country.textContent = errorMsg;
    this.elements.country.classList.remove('loading');
    this.elements.country.classList.add('error');
  }

  /**
   * Cache IP data
   */
  async cacheIPData(data) {
    try {
      await chrome.storage.local.set({
        ipDataCache: {
          data: data,
          timestamp: Date.now()
        }
      });
    } catch (error) {
      console.error('Failed to cache IP data:', error);
    }
  }

  /**
   * Get cached IP data
   */
  async getCachedIPData() {
    try {
      const result = await chrome.storage.local.get('ipDataCache');
      return result.ipDataCache || null;
    } catch (error) {
      console.error('Failed to get cached IP data:', error);
      return null;
    }
  }

  /**
   * Check if cache is still valid (1 hour)
   */
  isCacheValid(timestamp) {
    const ONE_HOUR = 60 * 60 * 1000;
    return Date.now() - timestamp < ONE_HOUR;
  }

  /**
   * Setup click-to-copy functionality for IP cards
   */
  setupClickToCopy() {
    const cards = [
      { element: document.getElementById('ip-card'), valueId: 'ip' },
      { element: document.getElementById('loc-card'), valueId: 'loc' },
      { element: document.getElementById('isp-card'), valueId: 'isp' },
      { element: document.getElementById('country-card'), valueId: 'country' }
    ];

    cards.forEach(({ element, valueId }) => {
      element.addEventListener('click', () => {
        const value = document.getElementById(valueId).textContent;
        if (value && !value.includes('Loading') && !value.includes('Failed')) {
          this.copyToClipboard(value, `${valueId} copied!`);
        }
      });
    });
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    this.elements.copyBtn.addEventListener('click', () => this.copyStream());
    this.elements.downloadBtn.addEventListener('click', () => this.downloadStream());
    this.elements.clearBtn.addEventListener('click', () => this.clearStream());
  }

  /**
   * Start automatic stream updates
   */
  startStreamUpdates() {
    this.updateStream();
    this.updateInterval = setInterval(() => this.updateStream(), 500);
  }

  /**
   * Update stream content
   */
  async updateStream() {
    try {
      const result = await chrome.storage.local.get({
        globalStream: "",
        streamMetadata: { lastUpdate: null }
      });

      const streamText = result.globalStream;

      if (streamText) {
        this.elements.stream.innerHTML = this.escapeHtml(streamText);
        this.elements.stream.scrollTop = this.elements.stream.scrollHeight;

        // Update statistics
        this.updateStreamStats(streamText, result.streamMetadata);
      } else {
        this.elements.stream.innerHTML = '<div class="stream-empty">Waiting for keyboard activity...</div>';
        this.resetStreamStats();
      }
    } catch (error) {
      console.error('Error updating stream:', error);
      this.showToast('Error updating stream', 'error');
    }
  }

  /**
   * Update stream statistics
   */
  updateStreamStats(text, metadata) {
    // Character count
    this.elements.charCount.textContent = text.length.toLocaleString();

    // Word count (approximate)
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    this.elements.wordCount.textContent = words.length.toLocaleString();

    // Last update time
    if (metadata.lastUpdate) {
      const timeDiff = Date.now() - metadata.lastUpdate;
      this.elements.lastUpdate.textContent = this.formatTimeDiff(timeDiff);
    } else {
      this.elements.lastUpdate.textContent = 'Just now';
    }
  }

  /**
   * Reset stream statistics
   */
  resetStreamStats() {
    this.elements.charCount.textContent = '0';
    this.elements.wordCount.textContent = '0';
    this.elements.lastUpdate.textContent = 'Never';
  }

  /**
   * Format time difference
   */
  formatTimeDiff(ms) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);

    if (seconds < 60) return `${seconds}s ago`;
    if (minutes < 60) return `${minutes}m ago`;
    return `${hours}h ago`;
  }

  /**
   * Copy stream to clipboard
   */
  async copyStream() {
    try {
      const streamText = this.elements.stream.textContent;
      
      if (!streamText || streamText === 'Waiting for keyboard activity...') {
        this.showToast('No content to copy', 'error');
        return;
      }

      await navigator.clipboard.writeText(streamText);
      this.showToast('Stream copied to clipboard!', 'success');

      // Visual feedback
      const originalText = this.elements.copyBtn.innerHTML;
      this.elements.copyBtn.innerHTML = '✅ Copied!';
      this.elements.copyBtn.disabled = true;

      setTimeout(() => {
        this.elements.copyBtn.innerHTML = originalText;
        this.elements.copyBtn.disabled = false;
      }, 1500);

    } catch (error) {
      console.error('Failed to copy:', error);
      this.showToast('Failed to copy stream', 'error');
    }
  }

  /**
   * Download stream as text file
   */
  async downloadStream() {
    try {
      const result = await chrome.storage.local.get({ globalStream: "" });
      const streamText = result.globalStream;

      if (!streamText) {
        this.showToast('No content to download', 'error');
        return;
      }

      const blob = new Blob([streamText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
      const filename = `whereip-stream-${timestamp}.txt`;

      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      this.showToast('Stream downloaded successfully!', 'success');

    } catch (error) {
      console.error('Failed to download:', error);
      this.showToast('Failed to download stream', 'error');
    }
  }

  /**
   * Clear stream data
   */
  async clearStream() {
    const confirmed = confirm(
      '⚠️ Clear entire stream history?\n\nThis action cannot be undone.'
    );

    if (!confirmed) return;

    try {
      await chrome.storage.local.set({
        globalStream: "",
        streamMetadata: { lastUpdate: null }
      });

      this.elements.stream.innerHTML = '<div class="stream-empty">Waiting for keyboard activity...</div>';
      this.resetStreamStats();
      this.showToast('Stream cleared successfully!', 'success');

    } catch (error) {
      console.error('Failed to clear stream:', error);
      this.showToast('Failed to clear stream', 'error');
    }
  }

  /**
   * Copy text to clipboard with feedback
   */
  async copyToClipboard(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      this.showToast(message || 'Copied to clipboard!', 'success');
    } catch (error) {
      console.error('Failed to copy:', error);
      this.showToast('Failed to copy', 'error');
    }
  }

  /**
   * Show toast notification
   */
  showToast(message, type = 'success') {
    this.elements.toast.textContent = message;
    this.elements.toast.className = `toast ${type}`;
    
    // Trigger reflow
    void this.elements.toast.offsetWidth;
    
    this.elements.toast.classList.add('show');

    setTimeout(() => {
      this.elements.toast.classList.remove('show');
    }, 3000);
  }

  /**
   * Escape HTML to prevent XSS
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Cleanup on popup close
   */
  cleanup() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }
  }
}

// Initialize popup when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const popup = new WhereIPPopup();

  // Cleanup on window unload
  window.addEventListener('beforeunload', () => {
    popup.cleanup();
  });
});