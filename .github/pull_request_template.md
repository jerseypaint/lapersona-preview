## 📋 Description
<!-- Provide a brief description of the changes in this PR -->

## 🎯 Type of Change
<!-- Mark the relevant option with an "x" -->
- [ ] 🐛 Bug fix (non-breaking change which fixes an issue)
- [ ] ✨ New feature (non-breaking change which adds functionality)
- [ ] 💥 Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] 📝 Documentation update
- [ ] 🎨 Style/UI update
- [ ] ♻️ Code refactor
- [ ] ⚡ Performance improvement
- [ ] 🔒 Security patch
- [ ] 🚀 Deployment/Infrastructure change

## 🔗 Related Issues
<!-- Link to related issues using #issue_number -->
Closes #
Related to #

## 🧪 Testing
<!-- Describe the tests you ran to verify your changes -->
- [ ] Unit tests pass locally
- [ ] Integration tests pass
- [ ] Manual testing completed
- [ ] E2E tests pass (if applicable)
- [ ] Load testing completed (for performance changes)
- [ ] Security scan completed (for security changes)

### Test Coverage
<!-- Include test coverage if relevant -->
- Current coverage: X%
- Coverage after changes: Y%

## 📸 Screenshots/Videos
<!-- If applicable, add screenshots or videos to help explain your changes -->
<details>
<summary>Click to expand</summary>

<!-- Add your screenshots here -->

</details>

## 📋 Checklist
<!-- Mark completed items with an "x" -->

### Code Quality
- [ ] My code follows the style guidelines of this project
- [ ] I have performed a self-review of my own code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings
- [ ] TypeScript types are properly defined
- [ ] No `console.log` statements left in production code

### Testing
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes
- [ ] I have tested this on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] I have tested this on mobile devices (if applicable)
- [ ] Error handling has been implemented and tested

### Security
- [ ] No sensitive data (API keys, passwords) is exposed
- [ ] Input validation is implemented where necessary
- [ ] SQL injection vulnerabilities have been checked (if database changes)
- [ ] XSS vulnerabilities have been checked (if frontend changes)
- [ ] Dependencies have been audited for vulnerabilities

### Performance
- [ ] Bundle size impact has been assessed (for frontend changes)
- [ ] Database queries are optimized (for backend changes)
- [ ] Caching strategies are implemented where appropriate
- [ ] No N+1 query problems introduced
- [ ] API response times are within SLA (<200ms for p95)

### Deployment
- [ ] Database migrations are backwards compatible
- [ ] Feature flags are implemented for gradual rollout (if applicable)
- [ ] Environment variables are documented
- [ ] Kubernetes manifests updated (if infrastructure changes)
- [ ] Rollback plan is documented

## 🚀 Deployment Notes
<!-- Any special instructions for deployment -->
- [ ] Database migration required
- [ ] Environment variables need to be added
- [ ] Cache needs to be cleared
- [ ] Third-party service configuration required
- [ ] Feature flag configuration needed

### Environment Variables
<!-- List any new environment variables -->
```
NEW_ENV_VAR=description
```

### Database Migrations
<!-- Describe any database changes -->
```sql
-- Add migration SQL or description here
```

## 📊 Performance Impact
<!-- For performance-critical changes -->
- **Before**: X ms response time, Y MB bundle size
- **After**: X ms response time, Y MB bundle size
- **Improvement**: Z%

## 🔄 Rollback Plan
<!-- How to rollback if something goes wrong -->
1. Step 1
2. Step 2
3. Step 3

## 🤝 Dependencies
<!-- List any PRs or issues that need to be merged first -->
- Depends on #PR_NUMBER
- Blocked by #ISSUE_NUMBER

## 👥 Reviewers Notes
<!-- Any specific areas you'd like reviewers to focus on -->
Please pay special attention to:
- 

## 📚 Additional Context
<!-- Add any other context about the PR here -->

---

### Definition of Done
- [ ] Code complete and follows standards
- [ ] Tests written and passing
- [ ] Documentation updated
- [ ] Code reviewed and approved
- [ ] Deployed to staging environment
- [ ] Acceptance criteria met
- [ ] Performance benchmarks met
- [ ] Security scan passed

### Labels
<!-- Suggested labels for this PR -->
`needs-review` `size/small|medium|large` `priority/low|medium|high|critical`