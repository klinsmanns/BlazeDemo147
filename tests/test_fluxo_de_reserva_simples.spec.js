// Bibliotecas
import { test, expect } from '@playwright/test'

// Funções ou métodos
test('Fluxo de Reserva - Script Simples', async ({ page }) => { // toda vez que o metodo tiver async deverá ter await no codigo
    // Abre o navegador
    await page.goto('https://blazedemo.com')
    // Seleciona a cidade de origem e de destino do vôo e clica no botão "find flights"
    await page.locator('select[name="fromPort"]').selectOption('São Paolo')
    await page.locator('select[name="toPort"]').selectOption('London')
    await page.locator('input.btn.btn-primary').click()   // depois do click sempre incluir o parenteses
    // Transição de página
    // Fazer a verificação se está na página certa baseado no texto âncora
    await expect(page.locator('h3')).toHaveText('Flights from São Paolo to London:')
    // Selecionar o voo desejado
    // await page.locator('.btn-small').click() // dessa maneira ele seleciona o primeiro botão que tiver na tela
    await page.getByRole('row', { name: 'Choose This Flight 234 United Airlines'}).getByRole('button').click()
    // Mudança de página
    // Verificar se estamos na página certa baseado em parte da URL
    await expect(page).toHaveURL(/purchase\.php/)
    // a proxima linha vai preencher a caixa de texto 
    await page.locator('#inputName').fill('Klinsmann')    // quando é um id tem que usar #, assim vai entender que é um id
    // selecionar bandeira como amex
    await page.locator('#cardType').selectOption('amex')
    // marcar o remember me - checkbox
    await page.locator('#rememberMe').check()
    // clicar no botão purchase
    await page.locator('.btn-primary').click()

    // mudança de página
    // verificar se estamos na página certa
    await expect(page).toHaveURL(/confirmation\.php/)
    // Verificar a mensagem de agradecimento e preço
    await expect(page.locator('h1')).toHaveText('Thank you for your purchase today!')
    await expect(page.getByRole('row', { name: 'Amount 555 USD'})).toBeVisible()
})