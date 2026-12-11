'use strict';
const ai=require('./ai.service');
const {validateContext,validateLesson,unavailable,promptContext,COMMON_PROMPT,LEVEL_GUIDE}=require('./ai-content-validation.service');
const {fallbackLesson}=require('../data/fallback-lessons');

async function generateLesson(context) {
  const ctx=validateContext(context);
  const system=COMMON_PROMPT+' '+LEVEL_GUIDE[ctx.level]+' Create a mini-lesson covering 1 to 3 supplied objectives, including at least one weak objective if any. If the world theme and objective differ, use the theme as a setting without changing the objective. Use 2–4 vocabulary items and 2–3 translated examples. Keep introduction, explanation and summary short. Output exactly {title,level,worldId,objectiveIds,introduction,explanation,vocabulary:[{en,translation}],examples:[{en,translation}],summary}.';
  try {
    const raw=await ai.generateAIResponse(system,JSON.stringify(promptContext(ctx)));
    return {...validateLesson(raw,ctx),source:'ai'};
  } catch {
    const fallback=fallbackLesson(ctx);
    if(fallback) return {...validateLesson(fallback,ctx),source:'fallback'};
    return unavailable();
  }
}
module.exports={generateLesson};
