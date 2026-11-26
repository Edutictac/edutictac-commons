const {test, expect} = require('@playwright/test');

test('administració: activa l’accés amb LliureX i mostra l’avís si falta Epoptes', async ({page}) => {
  let saved = [], state = {enabled:false, available:true, session_hours:12, updated_at:''};
  await page.addInitScript(() => localStorage.setItem('edutictac-admin-lang','va'));
  await page.route('**/api/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/admin/api/status') return route.fulfill({json:{backups:[],active_profiles:[],services:{},backup_timer:{},stack_version:'test'}});
    if (path === '/admin/api/modules') return route.fulfill({json:{configured:true,enabled:[],revision:'1'.repeat(64),phase:'idle',manageable:true}});
    if (path === '/api/admin/files/settings') return route.fulfill({json:{settings:{max_file_bytes:52428800,group_quota_bytes:524288000,student_quota_bytes:52428800,students_can_upload:true},usage:{files:0,total_bytes:0},disk_free_bytes:1048576000}});
    if (path === '/api/admin/lliurex/settings') {
      if (route.request().method() === 'PUT') { saved.push(route.request().postDataJSON()); state = {...state, enabled:true}; }
      return route.fulfill({json:state});
    }
    return route.fulfill({status:401,json:{error:'unauthorized'}});
  });
  await page.goto('/admin/');
  await expect(page.locator('#modulesApply')).toBeEnabled();
  await page.locator('[data-lliurex-settings] summary').click();
  await expect(page.locator('[data-lliurex-enabled]')).not.toBeChecked();
  await page.locator('[data-lliurex-enabled]').check();
  await page.locator('[data-lliurex-settings-save]').click();
  await expect(page.locator('[data-lliurex-settings-feedback]')).toContainText('actualitzat');
  expect(saved).toEqual([{enabled:true}]);
  state = {...state, available:false};
  await page.locator('[data-lliurex-settings-refresh]').click();
  await expect(page.locator('[data-lliurex-unavailable]')).toBeVisible();
});
