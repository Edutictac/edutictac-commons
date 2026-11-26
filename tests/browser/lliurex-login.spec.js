const {test, expect} = require('@playwright/test');

const identity = {id:'i1',group_id:'g1',public_code:'HID',login_name:'alumnat',auth_source:'lliurex',avatar_icon:'🚀'};

async function lliurex(page, mode) {
  const model = {authenticated:false, identity:{...identity}, mode, requests:[]};
  await page.addInitScript(() => localStorage.setItem('edutictac-portal-lang','va'));
  await page.route('**/api/**', route => {
    const request = route.request(), path = new URL(request.url()).pathname;
    if (path === '/api/modules/status') return route.fulfill({json:{enabled:['play','eduhoot','recursos']}});
    if (path === '/api/auth/session') return route.fulfill({json:{authenticated:model.authenticated,kind:model.authenticated?'student':'anonymous',lliurex_login_available:true}});
    if (path === '/api/student/lliurex/status') return route.fulfill({json:{pending:false}});
    if (path === '/api/auth/lliurex/epoptes') {
      model.requests.push({path,body:request.postDataJSON()});
      if (model.mode === 'group') return route.fulfill({json:{needs_group:true,login_name:'alumnat'}});
      if (model.mode === 'select') return route.fulfill({json:{needs_selection:true,login_name:'alumnat',identities:[
        {id:'i1',group_id:'g1',group_name:'GABCDE',group_label:'Aula 1'},
        {id:'i2',group_id:'g2',group_name:'GFGHIJ',group_label:'Aula 2'},
      ]}});
      model.authenticated = true;
      return route.fulfill({json:{identity:model.identity}});
    }
    if (path === '/api/student/lliurex/join') {
      model.requests.push({path,body:request.postDataJSON()});
      model.authenticated = true;
      return route.fulfill({json:{identity:model.identity}});
    }
    if (path === '/api/student/lliurex/select') {
      model.requests.push({path,body:request.postDataJSON()});
      model.authenticated = true;
      return route.fulfill({json:{identity:model.identity}});
    }
    if (path === '/api/student/dashboard' && model.authenticated) return route.fulfill({json:{identity:model.identity,assignments:[]}});
    if (path === '/api/student/profile' && model.authenticated) return route.fulfill({json:{identity:model.identity}});
    if (path === '/api/auth/logout') { model.authenticated = false; return route.fulfill({json:{ok:true}}); }
    return route.fulfill({status:401,json:{detail:'unauthenticated'}});
  });
  await page.goto('/student.html');
  return model;
}

test('entra amb Epoptes, demana el codi d’aula i mostra el nom d’usuari', async ({page}) => {
  const model = await lliurex(page, 'group');
  await expect(page.locator('#studentLliurexLogin')).toBeVisible();
  await page.locator('#studentLliurexLogin').click();
  await expect(page.locator('#studentLliurexGroup')).toBeVisible();
  await page.locator('#studentLliurexGroup').fill('gabcde');
  await page.locator('#studentLliurexJoin').click();
  await expect(page.locator('.student-profile')).toContainText('alumnat');
  await expect(page.locator('#studentLoginPanel')).toBeHidden();
  expect(model.requests.find(row=>row.path==='/api/student/lliurex/join').body.group_code).toBe('GABCDE');
});

test('tria una aula quan n’hi ha diverses', async ({page}) => {
  const model = await lliurex(page, 'select');
  await page.locator('#studentLliurexLogin').click();
  await expect(page.getByRole('button',{name:'Aula 1'})).toBeVisible();
  await expect(page.getByRole('button',{name:'Aula 2'})).toBeVisible();
  await page.getByRole('button',{name:'Aula 2'}).click();
  await expect(page.locator('.student-profile')).toContainText('alumnat');
  expect(model.requests.find(row=>row.path==='/api/student/lliurex/select').body.identity_id).toBe('i2');
});

test('un enllaç d’aula ?join= entra directament i neteja la URL', async ({page}) => {
  await lliurex(page, 'identity');
  await page.goto('/student.html?join=GABCDE');
  await expect(page.locator('.student-profile')).toContainText('alumnat');
  await expect(page).not.toHaveURL(/join=/);
});

test('si Epoptes no reconeix l’equip, es pot usar codi i PIN', async ({page}) => {
  const model = await lliurex(page, 'group');
  model.mode = 'group';
  await page.unroute('**/api/auth/lliurex/epoptes');
  await page.route('**/api/auth/lliurex/epoptes', route => route.fulfill({status:404,json:{detail:'client is not connected'}}));
  await page.locator('#studentLliurexLogin').click();
  await expect(page.locator('#studentOutput')).toContainText('No s’ha pogut reconéixer');
  await expect(page.locator('#studentCode')).toBeVisible();
});
