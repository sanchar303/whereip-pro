# Contributing to WhereIP Pro

Thank you for your interest in contributing to WhereIP Pro! This document provides guidelines and instructions for contributing.

## 🤝 How to Contribute

### Reporting Bugs

1. **Check existing issues** to avoid duplicates
2. **Use the bug report template**
3. **Include detailed information**:
   - Chrome version
   - Extension version
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Console errors (F12 → Console tab)

### Suggesting Features

1. **Search existing feature requests**
2. **Describe the feature clearly**:
   - Use case and benefits
   - Proposed implementation
   - Potential drawbacks
   - Alternative solutions considered

### Code Contributions

#### Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/whereip-pro.git
   cd whereip-pro
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the coding standards below
   - Test thoroughly
   - Update documentation

4. **Commit your changes**
   ```bash
   git commit -m "feat: add amazing feature"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request**
   - Describe your changes clearly
   - Link related issues
   - Add screenshots for UI changes

## 📝 Coding Standards

### JavaScript Style

- Use **ES6+ features** (classes, arrow functions, async/await)
- Use **meaningful variable names** (no single letters except loops)
- Add **JSDoc comments** for functions
- Use **const** by default, **let** when reassignment is needed
- Keep functions **small and focused** (Single Responsibility Principle)

#### Example:
```javascript
/**
 * Fetch IP data from API with fallback
 * @param {string} apiUrl - Primary API endpoint
 * @returns {Promise<Object>} IP data object
 */
async function fetchIPData(apiUrl) {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error('API failed');
    return await response.json();
  } catch (error) {
    console.error('Error fetching IP:', error);
    throw error;
  }
}
```

### HTML/CSS Style

- Use **semantic HTML5** elements
- Keep CSS **organized and modular**
- Use **CSS custom properties** for theming
- Follow **BEM naming** for complex components
- Ensure **accessibility** (ARIA labels, keyboard navigation)

### Error Handling

- Always use **try-catch** for async operations
- Provide **user-friendly error messages**
- Log errors to console with **clear prefixes**
- Never expose sensitive information in errors

#### Example:
```javascript
try {
  await riskyOperation();
} catch (error) {
  console.error('[WhereIP Pro] Operation failed:', error);
  this.showToast('Failed to complete operation', 'error');
}
```

### Performance Best Practices

- **Debounce** rapid events (typing, scrolling)
- **Batch** API calls and storage operations
- Use **efficient selectors** (getElementById over querySelector)
- **Cache** DOM references
- **Clean up** event listeners and intervals

## 🧪 Testing

### Manual Testing Checklist

Before submitting a PR, test:

- [ ] Extension loads without errors
- [ ] IP data fetches correctly
- [ ] Text capture works on multiple websites
- [ ] Copy/download/clear functions work
- [ ] UI is responsive and smooth
- [ ] No console errors
- [ ] Works in incognito mode
- [ ] Storage limits are respected

### Testing Different Scenarios

1. **Network Issues**: Test with slow/no internet
2. **Edge Cases**: Empty stream, very long text, special characters
3. **Permissions**: Test with restricted permissions
4. **Browser Versions**: Test on different Chrome versions

## 📚 Documentation

### Update Documentation When:

- Adding new features
- Changing existing behavior
- Fixing important bugs
- Modifying configuration options

### Documentation Files to Update:

- `README.md` - Main documentation
- `CHANGELOG.md` - Version history
- Code comments - Inline documentation
- JSDoc comments - Function documentation

## 🎨 UI/UX Guidelines

### Design Principles

1. **Consistency**: Follow existing design patterns
2. **Clarity**: Make UI intuitive and self-explanatory
3. **Feedback**: Provide visual feedback for all actions
4. **Performance**: Keep animations smooth (60fps)
5. **Accessibility**: Support keyboard navigation and screen readers

### Color Palette

```css
--primary: #6366f1      /* Main brand color */
--accent: #10b981       /* Success/highlight */
--danger: #ef4444       /* Error/warning */
--bg: #0f172a          /* Background */
--card: #1e293b        /* Card background */
--text: #f8fafc        /* Primary text */
```

## 🔍 Code Review Process

### What Reviewers Look For:

1. **Code Quality**: Clean, readable, maintainable
2. **Functionality**: Works as intended, no bugs
3. **Performance**: Efficient, no memory leaks
4. **Security**: No vulnerabilities, safe practices
5. **Documentation**: Properly documented changes
6. **Testing**: Adequate test coverage

### Review Timeline:

- Initial review: **2-3 business days**
- Follow-up reviews: **1-2 business days**
- Approval and merge: **1 business day**

## 📋 Commit Message Convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting)
- `refactor:` Code refactoring
- `perf:` Performance improvements
- `test:` Adding/updating tests
- `chore:` Maintenance tasks

#### Examples:
```
feat: add download stream functionality
fix: resolve memory leak in popup updates
docs: update installation instructions
refactor: improve storage management code
perf: optimize text batching algorithm
```

## ❓ Questions?

- Open a [Discussion](https://github.com/yourusername/whereip-pro/discussions)
- Join our [Discord](https://discord.gg/whereippro)
- Email: dev@whereippro.com

## 🏆 Recognition

Contributors will be:
- Listed in README.md
- Mentioned in release notes
- Given credit in CHANGELOG.md

Thank you for making WhereIP Pro better! 🙌