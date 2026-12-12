'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const catalog = require('../data/objective-catalog');

const WORLDS = [
  'prairie-soleil',
  'cascade-cristal',
  'sommets-etoiles',
  'chateau-nuages'
];
const LEVELS = ['Starter', 'Explorer', 'Adventurer'];

test('catalogue V2 exposes and validates all 72 migration 006 objective IDs', () => {
  const ids = [];
  for (const worldId of WORLDS) {
    for (const level of LEVELS) {
      for (const [suffix, category] of Object.entries(catalog.SUFFIX_CATEGORIES)) {
        const id = catalog.objectiveIdFor(worldId, level, suffix);
        ids.push(id);
        assert.ok(id.endsWith('-rev2'), id);
        assert.ok(catalog.OBJECTIVE_IDS.has(id), id);
        const validated = catalog.validateObjective({
          id,
          title: 'Compétence pédagogique V2',
          category,
          description: 'Description pédagogique vérifiée dans le catalogue MySQL.'
        }, worldId, level);
        assert.equal(validated.id, id);
        assert.equal(validated.category, category);
        assert.equal(validated.suffix, suffix);
      }
    }
  }

  assert.equal(ids.length, 72);
  assert.equal(new Set(ids).size, 72);
  assert.equal(catalog.OBJECTIVE_IDS.size, 72);
});

test('accepts migrated objectives whose wording has no literal world keyword', () => {
  const objectives = [
    ['prairie-soleil-starter-g2-rev2', 'prairie-soleil', 'Starter', 'Exprimer une capacité avec can', 'Grammar', 'Choisir can ou cannot dans des phrases simples comme A bird can fly.'],
    ['prairie-soleil-explorer-g1-rev2', 'prairie-soleil', 'Explorer', 'Décrire les habitudes au présent simple', 'Grammar', 'Choisir la base verbale ou la troisième personne en -s/-es/-ies : rabbits eat, a rabbit eats, a bird flies.'],
    ['prairie-soleil-adventurer-v2-rev2', 'prairie-soleil', 'Adventurer', 'Décrire les comportements et la protection', 'Vocabulary', 'Employer feed, migrate, hide, protect et danger en contexte.'],
    ['cascade-cristal-explorer-g2-rev2', 'cascade-cristal', 'Explorer', 'Choisir un vêtement avec should', 'Grammar', 'Compléter une recommandation simple : You should wear a coat.'],
    ['cascade-cristal-adventurer-r1-rev2', 'cascade-cristal', 'Adventurer', 'Lire et comparer deux prévisions', 'Reading', 'Comparer deux jours ou lieux et justifier un choix à partir du texte.'],
    ['sommets-etoiles-explorer-v2-rev2', 'sommets-etoiles', 'Explorer', 'Exprimer un besoin ou demander de l’aide', 'Vocabulary', 'Comprendre I need help, Can you help me? et I don’t understand.'],
    ['sommets-etoiles-explorer-g2-rev2', 'sommets-etoiles', 'Explorer', 'Formuler une demande polie', 'Grammar', 'Choisir can ou could dans une demande courte et une réponse adaptée.'],
    ['sommets-etoiles-adventurer-g2-rev2', 'sommets-etoiles', 'Adventurer', 'Proposer une solution avec should ou could', 'Grammar', 'Choisir une suggestion bienveillante adaptée à une situation fictive.'],
    ['sommets-etoiles-adventurer-s1-rev2', 'sommets-etoiles', 'Adventurer', 'Jouer un dialogue de soutien', 'Speaking', 'Décrire une situation fictive, écouter une réponse et proposer une solution polie.'],
    ['chateau-nuages-starter-g2-rev2', 'chateau-nuages', 'Starter', 'Réviser can et les questions simples', 'Grammar', 'Compléter des phrases de capacité et des questions comme How are you?'],
    ['chateau-nuages-explorer-g1-rev2', 'chateau-nuages', 'Explorer', 'Réviser présent simple et présent continu', 'Grammar', 'Distinguer une habitude d’une action en cours dans des phrases accessibles.'],
    ['chateau-nuages-explorer-g2-rev2', 'chateau-nuages', 'Explorer', 'Réviser because et les recommandations', 'Grammar', 'Choisir une justification ou une recommandation avec because, should ou can.'],
    ['chateau-nuages-adventurer-g1-rev2', 'chateau-nuages', 'Adventurer', 'Réviser le passé et les projets', 'Grammar', 'Choisir le prétérit simple ou going to selon les repères temporels.'],
    ['chateau-nuages-adventurer-g2-rev2', 'chateau-nuages', 'Adventurer', 'Réviser comparatifs et connecteurs', 'Grammar', 'Compléter une comparaison ou relier des idées avec because, so et but.'],
    ['chateau-nuages-adventurer-r1-rev2', 'chateau-nuages', 'Adventurer', 'Comprendre un récit de synthèse', 'Reading', 'Identifier le déroulement, les causes et les conséquences dans un récit de six à dix phrases.']
  ];

  assert.equal(objectives.length, 15);
  for (const [id, worldId, level, title, category, description] of objectives) {
    assert.doesNotThrow(() => catalog.validateObjective({
      id, title, category, description
    }, worldId, level), id);
  }
});

test('rejects legacy IDs and rejects categories inconsistent with the V2 suffix', () => {
  assert.throws(() => catalog.validateObjective({
    id: 'prairie-soleil-explorer-g1',
    title: 'Présent simple',
    category: 'Grammar'
  }, 'prairie-soleil', 'Explorer'), { code: 'OBJECTIVE_SCOPE_MISMATCH' });

  assert.throws(() => catalog.validateObjective({
    id: 'prairie-soleil-explorer-g1-rev2',
    title: 'Présent simple',
    category: 'Vocabulary'
  }, 'prairie-soleil', 'Explorer'), { code: 'OBJECTIVE_CATEGORY_MISMATCH' });

  assert.equal(
    catalog.objectiveIdFor('prairie-soleil', 'Explorer', 'g1'),
    'prairie-soleil-explorer-g1-rev2'
  );
  assert.equal(
    catalog.objectiveIdFor('prairie-soleil', 'Explorer', 'g1-rev2'),
    'prairie-soleil-explorer-g1-rev2'
  );
});

test('world-topic matching accepts catalogue wording and rejects unrelated themes', () => {
  assert.equal(catalog.matchesWorldTheme('Weather forecast, rain and clothing', 'cascade-cristal'), true);
  assert.equal(catalog.matchesWorldTheme('Polite dialogue and asking for help', 'sommets-etoiles'), true);
  assert.equal(catalog.matchesWorldTheme('Animals, habitats and wildlife', 'prairie-soleil'), true);
  assert.equal(catalog.matchesWorldTheme('Reading, grammar and revision', 'chateau-nuages'), true);
  assert.equal(catalog.matchesWorldTheme('Weather forecast', 'prairie-soleil'), false);
});

