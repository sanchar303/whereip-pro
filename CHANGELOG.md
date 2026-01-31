# Changelog

All notable changes to WhereIP Pro will be documented in this file.

## [5.0.0] - 2026-01-31

### 🎉 Major Release - Complete Rewrite

#### Added
- **Enhanced UI/UX**
  - Modern dark theme with gradient accents
  - Smooth animations and transitions
  - Professional loading states
  - Toast notifications for user feedback
  - Hover tooltips for better guidance
  - Click-to-copy functionality for all data fields

- **Network Intelligence**
  - Dual API system with automatic fallback
  - Smart caching (1-hour validity)
  - Extended network information (ISP, country, city)
  - Visual loading indicators
  - Error handling with user-friendly messages

- **Text Stream Features**
  - Real-time statistics (characters, words, last update)
  - Download stream as text file
  - Auto-scroll to latest content
  - Improved stream formatting
  - Better memory management

- **Security & Privacy**
  - Automatic password field exclusion
  - XSS protection with HTML escaping
  - Keyboard shortcut detection
  - Privacy-focused data handling

- **Performance Improvements**
  - Intelligent text batching
  - Efficient storage management
  - Auto-cleanup system (prevents bloat)
  - Reduced API calls with caching
  - Optimized event listeners

#### Changed
- Complete UI redesign with modern aesthetics
- Improved code architecture with class-based structure
- Enhanced error handling throughout
- Better documentation and comments
- Optimized storage usage (100KB limit with auto-cleanup)

#### Fixed
- Memory leaks in popup updates
- Race conditions in storage operations
- Inconsistent error messages
- UI flickering during updates
- Storage quota exceeded errors

---

## [4.0] - Previous Version

### Features
- Basic IP tracking
- Text stream capture
- Simple UI
- Manual cleanup only

---

## Future Roadmap

### Planned for 5.1.0
- [ ] Custom domain exclusion list
- [ ] Export formats (JSON, CSV)
- [ ] Stream search functionality
- [ ] Dark/light theme toggle
- [ ] Keyboard shortcuts

### Planned for 6.0.0
- [ ] Cloud sync option
- [ ] Multi-device support
- [ ] Advanced filtering options
- [ ] Stream analytics dashboard
- [ ] Custom capture rules

---

**Note**: This project follows [Semantic Versioning](https://semver.org/).