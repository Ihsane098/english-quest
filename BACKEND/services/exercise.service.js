'use strict';
const ai=require('./ai.service');
const {validateContext,validateLesson,validateExercises,unavailable,promptContext,COMMON_PROMPT,LEVEL_GUIDE}=require('./ai-content-validation.service');
const {fallbackExercises}=require('../data/fallback-exercises');

async function generateExercises(context, lesson) {
  const ctx=validateContext(context);
  const checked=validateLesson(lesson,ctx,'VALIDATION');
  const system=COMMON_PROMPT+' '+LEVEL_GUIDE[ctx.level]+' Generate exactly five distinct multiple-choice questions based ONLY on the supplied lesson. Cover every lesson objective; reinforce weak objectives more often when possible. Do not claim to assess pronunciation or speaking performance from a QCM: assess only recognition of expressions. Each question has exactly three distinct options with IDs A, B, C, only one semantically correct answer, a short explanation in the helper language, and difficulty Easy, Medium or Hard. Use short prompts, short options and compact explanations (prefer <= 65 characters each) to fit the token budget. Output exactly {title,level,worldId,questions:[{id,objectiveId,category,difficulty,question,options:[{id,label}],correctOptionId,explanation}]}.';
  try {
    const raw=await ai.generateAIResponse(system,JSON.stringify({context:promptContext(ctx),lesson:checked}));
    return {...validateExercises(raw,ctx,checked),source:'ai'};
  } catch {
    const fallback=fallbackExercises(ctx,checked);
    if(fallback) return {...validateExercises(fallback,ctx,checked),source:'fallback'};
    return unavailable();
  }
}
// Retour public facultatif : le backend doit conserver la version integrale cote serveur.
function toPublicExercises(exercises) {
  return {title:exercises.title,level:exercises.level,worldId:exercises.worldId,source:exercises.source,
    questions:exercises.questions.map(q=>({id:q.id,objectiveId:q.objectiveId,category:q.category,difficulty:q.difficulty,question:q.question,
      options:q.options.map(o=>({id:o.id,label:o.label}))}))};
}
module.exports={generateExercises,toPublicExercises};
