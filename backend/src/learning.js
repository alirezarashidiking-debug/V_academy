'use strict';
// Deterministic, transparent learner-state heuristic. Not a generative AI model.
function recommend(progress=[], lessons=[]){
 const done=new Set(progress.filter(p=>p.completed).map(p=>p.lesson_slug));
 const attempted=new Map(progress.map(p=>[p.lesson_slug,Number(p.attempts||0)]));
 const ordered=[...lessons];
 const next=ordered.find(l=>!done.has(l.slug));
 if(!next)return {action:'review',reason:'All published lessons are marked complete. Review key concepts or revisit activities.',lesson:null,signals:{completed:done.size,total:ordered.length}};
 const prior=ordered.filter(l=>done.has(l.slug));
 const struggling=prior.find(l=>(attempted.get(l.slug)||0)>=3);
 return {action:struggling?'review-and-continue':'continue',reason:struggling?`Multiple attempts recorded for ${struggling.title}; consider reviewing it before advancing.`:'Continue with the next unfinished published lesson.',lesson:{slug:next.slug,title:next.title},signals:{completed:done.size,total:ordered.length,attemptsForNext:attempted.get(next.slug)||0,reviewSlug:struggling?.slug||null}};
}
module.exports={recommend};
