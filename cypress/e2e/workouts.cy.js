/**
 * Pruebas E2E de FitTrack. La app usa MSW en el navegador, por lo que las
 * APIs REST (/api/workouts) y GraphQL (/graphql) responden con datos mock.
 */
describe('FitTrack - seguimiento de entrenamientos', () => {
  it('1. Lista los entrenamientos disponibles desde la API REST', () => {
    cy.visit('/');
    cy.contains('h2', 'Entrenamientos disponibles').should('be.visible');
    cy.get('[data-testid="workout-card"]').should('have.length', 6);
    cy.get('[data-testid="workout-card"]')
      .first()
      .should('contain', 'Cardio HIIT matutino')
      .and('contain', '30 min')
      .and('contain', 'cardio');
  });

  it('2. Filtra por categoría y busca por nombre', () => {
    cy.visit('/');
    cy.contains('button', 'Fuerza').click();
    cy.get('[data-testid="workout-card"]').should('have.length', 3);
    cy.get('[data-testid="workout-card"]').each(($card) => {
      cy.wrap($card).should('contain', 'fuerza');
    });

    cy.contains('button', 'Todas').click();
    cy.get('input[type="search"]').type('yoga');
    cy.get('[data-testid="workout-card"]').should('have.length', 1).and('contain', 'Yoga flexibilidad');

    cy.get('input[type="search"]').clear();
    cy.get('input[type="search"]').type('pilates');
    cy.contains('No hay entrenamientos que coincidan.').should('be.visible');
  });

  it('3. Muestra el detalle de un entrenamiento desde la API GraphQL', () => {
    cy.visit('/');
    cy.contains('[data-testid="workout-card"]', 'Piernas y glúteos').contains('Ver detalle').click();
    cy.location('pathname').should('eq', '/workouts/5');
    cy.contains('h2', 'Piernas y glúteos').should('be.visible');
    cy.get('[data-testid="calories"]').should('contain', '380 kcal');
    cy.get('table tbody tr').should('have.length', 4);
    cy.contains('td', 'Sentadillas').parent().should('contain', '4').and('contain', '12');

    cy.contains('Volver al listado').click();
    cy.location('pathname').should('eq', '/');
  });

  it('4. Agrega entrenamientos al plan y registra su progreso', () => {
    cy.visit('/workouts/1');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.contains('button', 'Agregado a mi plan').should('be.disabled');
    cy.get('[data-testid="plan-count"]').should('have.text', '1');

    cy.visit('/workouts/3');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.get('[data-testid="plan-count"]').should('have.text', '2');

    cy.get('[data-testid="nav-plan"]').click();
    cy.get('[data-testid="plan-item"]').should('have.length', 2);
    cy.get('[data-testid="plan-progress"]').should('contain', 'Completados 0 de 2 (0%)');

    cy.contains('[data-testid="plan-item"]', 'Cardio HIIT matutino').find('input[type="checkbox"]').check();
    cy.get('[data-testid="plan-progress"]')
      .should('contain', 'Completados 1 de 2 (50%)')
      .and('contain', '30 min entrenados · 350 kcal quemadas');

    // El progreso se conserva al recargar la página
    cy.reload();
    cy.get('[data-testid="plan-progress"]').should('contain', 'Completados 1 de 2 (50%)');
  });

  it('5. Quita entrenamientos y vacía el plan', () => {
    cy.visit('/workouts/2');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.visit('/workouts/6');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.get('[data-testid="nav-plan"]').click();

    cy.contains('button', 'Quitar').first().click();
    cy.get('[data-testid="plan-item"]').should('have.length', 1);
    cy.contains('button', 'Vaciar plan').click();
    cy.contains('Aún no agregas entrenamientos a tu plan.').should('be.visible');
    cy.get('[data-testid="plan-count"]').should('have.text', '0');
  });
});
