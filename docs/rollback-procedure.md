# Rollback Procedure for Static Hosting Deployment

**Purpose**: This document defines the procedure for rolling back the Habbit application to a previous version in case of critical issues after deployment.

**Application Type**: Static site (client-side only React app)  
**Deployment Method**: Static file hosting (Netlify, Vercel, GitHub Pages, etc.)  
**Data Storage**: Browser localStorage (client-side only)

---

## Rollback Scenarios

### Scenario 1: Critical Bug in Production
- App crashes or doesn't load
- Data corruption or loss
- Performance degradation
- Security vulnerability

### Scenario 2: User Experience Issues
- UI broken or unusable
- Features not working as expected
- Mobile experience degraded

### Scenario 3: Data Migration Issues
- Existing user data not loading correctly
- localStorage structure incompatibility
- Data loss or corruption

---

## Rollback Procedure

### Step 1: Identify the Issue

1. **Verify the Problem**:
   - Check browser console for errors
   - Test in multiple browsers
   - Verify localStorage data integrity
   - Check if issue affects all users or specific cases

2. **Determine Rollback Necessity**:
   - Is the issue critical enough to require immediate rollback?
   - Can the issue be fixed with a hotfix instead?
   - What is the impact on users?

3. **Document the Issue**:
   - Screenshot or video of the problem
   - Browser console errors
   - Steps to reproduce
   - Affected user count (if known)

### Step 2: Prepare Rollback

1. **Identify Previous Version**:
   - Check git tags or release notes
   - Identify last known good version
   - Verify previous version is available

2. **Backup Current State** (if possible):
   - Export current build artifacts
   - Document current configuration
   - Note any environment-specific settings

3. **Notify Stakeholders** (if applicable):
   - Inform team of rollback decision
   - Prepare user communication (if needed)

### Step 3: Execute Rollback

#### For Git-Based Deployment (GitHub Pages, Netlify, Vercel)

**Method A: Git Revert**
```bash
# 1. Identify the commit to revert to
git log --oneline

# 2. Revert to previous commit
git revert <commit-hash>

# 3. Push to trigger deployment
git push origin main
```

**Method B: Git Reset (if revert not possible)**
```bash
# 1. Reset to previous commit
git reset --hard <previous-commit-hash>

# 2. Force push (use with caution)
git push origin main --force
```

**Method C: Manual File Replacement**
1. Checkout previous version locally
2. Build previous version: `npm run build`
3. Upload `dist/` contents to hosting provider
4. Clear CDN cache (if applicable)

#### For Manual Deployment

1. **Locate Previous Build**:
   - Check build artifacts folder
   - Use versioned builds if available
   - Or rebuild previous version from git

2. **Deploy Previous Build**:
   - Upload previous `dist/` folder contents
   - Replace all files in hosting directory
   - Ensure all files are updated (not just changed ones)

3. **Clear CDN/Hosting Cache**:
   - Clear CDN cache (Cloudflare, etc.)
   - Clear browser cache (instruct users if needed)
   - Wait for cache propagation (5-15 minutes)

### Step 4: Verify Rollback

1. **Functional Verification**:
   - [ ] App loads without errors
   - [ ] All core features work
   - [ ] Existing user data loads correctly
   - [ ] No console errors
   - [ ] Performance is acceptable

2. **Data Integrity Check**:
   - [ ] localStorage data is readable
   - [ ] No data corruption
   - [ ] Existing habits/records display correctly
   - [ ] Statistics calculate correctly

3. **Cross-Browser Testing**:
   - [ ] Chrome works correctly
   - [ ] Firefox works correctly
   - [ ] Safari works correctly (if applicable)
   - [ ] Mobile browsers work correctly

4. **User Verification**:
   - [ ] Test with actual user data (if possible)
   - [ ] Verify no data loss occurred
   - [ ] Confirm user experience is restored

### Step 5: Post-Rollback Actions

1. **Document Rollback**:
   - Record rollback date and time
   - Document reason for rollback
   - Note which version was rolled back to
   - List issues that triggered rollback

2. **Investigate Root Cause**:
   - Analyze what went wrong
   - Review code changes that caused issue
   - Identify gaps in testing
   - Document lessons learned

3. **Plan Fix**:
   - Create issue/ticket for the bug
   - Plan fix with proper testing
   - Schedule re-deployment after fix verified

4. **Update Documentation**:
   - Update this rollback procedure if needed
   - Document any new rollback steps discovered
   - Update testing checklist if gaps found

---

## Rollback Triggers and Thresholds

### Automatic Rollback Triggers

**Not Applicable** - Static hosting doesn't support automatic rollback. Manual intervention required.

### Manual Rollback Thresholds

**Immediate Rollback Required**:
- App doesn't load at all
- Data loss or corruption
- Security vulnerability exposed
- Critical functionality broken (>50% of users affected)

**Consider Rollback**:
- Performance degradation (>50% slower)
- UI broken on mobile devices
- Features not working as expected
- User complaints increasing

**Hotfix Preferred**:
- Minor UI issues
- Non-critical bugs
- Performance issues affecting <10% of users
- Issues that can be fixed quickly

---

## Data Migration Considerations

### Backward Compatibility

**Important**: The enhancement is designed to maintain backward compatibility. However, if rollback is needed:

1. **Existing Data**: Previous version should read existing localStorage data correctly
2. **New Data Fields**: Previous version may ignore new fields (userProgress, userBadges, etc.)
3. **No Data Loss**: Existing habits, records, and stats should remain intact

### If Data Structure Changed

**Scenario**: Enhancement added new localStorage keys that previous version doesn't recognize.

**Impact**: 
- Previous version will ignore new keys
- Existing data (habits, records, stats) should work normally
- New features (XP, badges) won't work, but core functionality remains

**Action**: 
- No migration needed - previous version simply ignores new data
- User can continue using app normally
- When re-deploying fixed version, new data will be available again

---

## Rollback Communication

### Internal Communication

1. **Notify Team**:
   - Inform developers of rollback
   - Share reason and timeline
   - Coordinate fix development

2. **Update Status**:
   - Update project status/documentation
   - Note rollback in change log
   - Document lessons learned

### User Communication (if needed)

**If Rollback Affects Users**:

1. **Communication Channels**:
   - In-app notification (if possible)
   - Email (if user base)
   - Social media (if applicable)

2. **Message Template**:
   ```
   We've temporarily rolled back to a previous version to fix an issue.
   Your data is safe and all core features are working.
   We'll deploy the updated version shortly.
   ```

---

## Prevention Strategies

### Pre-Deployment

1. **Thorough Testing**:
   - Complete manual regression testing
   - Test on multiple browsers
   - Test on mobile devices
   - Verify data integrity

2. **Staged Rollout** (if possible):
   - Deploy to staging environment first
   - Test in production-like environment
   - Gradual rollout to users (if multi-user)

3. **Feature Flags**:
   - Use localStorage flags to enable/disable features
   - Allows quick disable without full rollback

### Post-Deployment

1. **Monitoring**:
   - Check browser console for errors
   - Monitor user feedback
   - Watch for performance issues

2. **Quick Response**:
   - Have rollback procedure ready
   - Keep previous build artifacts available
   - Document deployment process clearly

---

## Rollback Checklist

### Before Rollback

- [ ] Issue verified and documented
- [ ] Rollback decision made and approved
- [ ] Previous version identified
- [ ] Team notified (if applicable)
- [ ] Rollback procedure reviewed

### During Rollback

- [ ] Previous version deployed
- [ ] CDN cache cleared
- [ ] Deployment verified successful

### After Rollback

- [ ] App functionality verified
- [ ] Data integrity confirmed
- [ ] Cross-browser testing completed
- [ ] Rollback documented
- [ ] Root cause investigation started
- [ ] Fix plan created

---

## Quick Reference

**Rollback Command (Git)**:
```bash
git revert <commit-hash>
git push origin main
```

**Build Previous Version**:
```bash
git checkout <previous-commit-hash>
npm run build
# Upload dist/ to hosting
```

**Clear Cache**:
- CDN: Use hosting provider's cache clear function
- Browser: Hard refresh (Ctrl+Shift+R / Cmd+Shift+R)

---

**Last Updated**: 2025-01-27  
**Version**: 1.0

