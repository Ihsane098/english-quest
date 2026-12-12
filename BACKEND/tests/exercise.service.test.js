'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const ai=require('../services/ai.service');
const {generateLesson}=require('../services/lesson.service');
const {generateExercises,toPublicExercises}=require('../services/exercise.service');
const {fallbackLesson}=require('../data/fallback-lessons');
const {fallbackExercises}=require('../data/fallback-exercises');
const ctx={level:'Explorer',cefr:'A1+',worldId:'prairie-soleil',topic:'Animals and nature',schoolYear:5,helperLanguage:'fr',
  objectives:[{id:'prairie-soleil-explorer-v1-rev2',title:'Nommer les animaux et leurs habitats',category:'Vocabulary'},{id:'prairie-soleil-explorer-g1-rev2',title:'Décrire les habitudes au présent simple',category:'Grammar'}],weakTopics:['prairie-soleil-explorer-g1-rev2'],masteredTopics:['prairie-soleil-explorer-v1-rev2']};
const lesson=fallbackLesson(ctx);
const raw=()=>fallbackExercises(ctx,lesson);
const differentLesson={...lesson,title:'Other animal lesson'};

test('Cinq QCM lies au cours et aux objectifs ; projection publique sans correction',async t=>{
  const mock=t.mock.method(ai,'generateAIResponse',async(system,user)=>{const data=JSON.parse(user);assert.deepEqual(data.lesson,lesson);assert.deepEqual(data.context.weakTopics,['prairie-soleil-explorer-g1-rev2']);assert.match(system,/exactly five/);return raw();});
  const out=await generateExercises(ctx,lesson);assert.equal(out.source,'ai');assert.equal(out.questions.length,5);assert.equal(mock.mock.callCount(),1);
  const pub=toPublicExercises(out);assert.equal(pub.questions.length,5);for(const q of pub.questions){assert.equal(Object.hasOwn(q,'correctOptionId'),false);assert.equal(Object.hasOwn(q,'explanation'),false);assert.equal(q.options.length,3);}assert.equal(out.questions[0].correctOptionId,'B');
});
test('Cours incompatible ou contexte invalide : aucun appel',async t=>{
  const mock=t.mock.method(ai,'generateAIResponse',async()=>raw());
  for(const bad of [{...lesson,level:'Starter'},{...lesson,worldId:'cascade-cristal'},{...lesson,objectiveIds:['invented']},null]) await assert.rejects(generateExercises(ctx,bad),{code:'VALIDATION'});
  await assert.rejects(generateExercises({...ctx,level:'Invalid'},lesson),{code:'VALIDATION'});assert.equal(mock.mock.callCount(),0);
});
const corruptions={
  'nombre de questions incorrect':r=>r.questions.pop(),
  'ID de question duplique':r=>r.questions[1].id=r.questions[0].id,
  'enonce duplique':r=>r.questions[1].question=r.questions[0].question,
  'deux options seulement':r=>r.questions[0].options.pop(),
  'ID option duplique':r=>r.questions[0].options[1].id='A',
  'label option duplique':r=>r.questions[0].options[1].label='EAT',
  'correction inexistante':r=>r.questions[0].correctOptionId='D',
  'objectif invente':r=>r.questions[0].objectiveId='invented',
  'objectif autorise mais hors cours':r=>{r.questions[0].objectiveId='prairie-soleil-explorer-v1-rev2';r.questions[0].category='Vocabulary';},
  'categorie incoherente':r=>r.questions[0].category='Reading',
  'difficulte invalide':r=>r.questions[0].difficulty='Impossible',
  'texte trop long':r=>r.questions[0].question='x'.repeat(201),
  'monde incompatible':r=>r.worldId='cascade-cristal',
  'niveau incompatible':r=>r.level='Starter',
  'HTML':r=>r.questions[0].explanation='<b>answer</b>'
};
for(const [name,mutate] of Object.entries(corruptions)) test(`Rejet : ${name}`,async t=>{
  const invalid=raw();mutate(invalid);t.mock.method(ai,'generateAIResponse',async()=>invalid);
  await assert.rejects(generateExercises(ctx,differentLesson),{code:'AI_CONTENT_UNAVAILABLE'});
});
test('Tous les objectifs du cours doivent etre evalues',async t=>{
  t.mock.method(ai,'generateAIResponse',async()=>raw());await assert.rejects(generateExercises(ctx,{...lesson,objectiveIds:['prairie-soleil-explorer-g1-rev2','prairie-soleil-explorer-v1-rev2']}),{code:'AI_CONTENT_UNAVAILABLE'});
});
test('JSON invalide : secours uniquement si cours identique',async t=>{
  t.mock.method(ai,'generateAIResponse',async()=>'{invalid');
  assert.equal((await generateExercises(ctx,lesson)).source,'fallback');await assert.rejects(generateExercises(ctx,differentLesson),{code:'AI_CONTENT_UNAVAILABLE'});
});
test('Groq indisponible : cours et exercices de secours coherents',async t=>{
  t.mock.method(ai,'generateAIResponse',async()=>{throw Error('offline');});
  const generated=await generateLesson(ctx);const exercises=await generateExercises(ctx,generated);assert.equal(generated.source,'fallback');assert.equal(exercises.source,'fallback');assert.equal(exercises.questions.length,5);
  for(const q of exercises.questions) assert.equal(q.objectiveId,'prairie-soleil-explorer-g1-rev2');
});
