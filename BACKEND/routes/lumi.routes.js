const express=require("express");
const {rateLimit}=require("express-rate-limit");
const authenticate=require("../middleware/auth.middleware");
const authorizeRoles=require("../middleware/role.middleware");
const {story,practice,topics}=require("../controllers/lumi.controller");
const {lesson}=require("../controllers/lesson.controller");
const router=express.Router();

const common={windowMs:60*60*1000,standardHeaders:"draft-8",legacyHeaders:false,message:{message:"Limite pedagogique atteinte. Reessaie plus tard."}};
const lessonLimit=rateLimit({...common,limit:6,keyGenerator:req=>"lesson-"+req.user.id});
const storyLimit=rateLimit({...common,limit:4,keyGenerator:req=>"story-"+req.user.id});
const practiceLimit=rateLimit({...common,limit:15,keyGenerator:req=>"practice-"+req.user.id});
const globalLimit=rateLimit({...common,limit:60,keyGenerator:()=>"lumi-global"});
router.use(authenticate,authorizeRoles("child"));
router.get("/topics",topics);
router.post("/lesson",lessonLimit,globalLimit,lesson);
router.post("/story",storyLimit,globalLimit,story);
router.post("/practice",practiceLimit,globalLimit,practice);
module.exports=router;
