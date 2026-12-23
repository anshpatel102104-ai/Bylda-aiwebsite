// The usable part of each guide: the template, list or worked numbers its title promises.
export const extras={
'sales-call-scorecard':[
 {k:'table',h:'The scorecard',p:'Copy this into a sheet. Mark each row Yes, No or No opportunity, and add the timestamp.',head:['Check','Counts as Yes when','Mark No opportunity when'],rows:[
 ['Current process','The rep asks how it’s handled today and follows up at least once','It was covered on an earlier call'],
 ['Cost of waiting','The buyer describes what the problem costs in time, money or risk','The buyer already put a number on it'],
 ['Concern explored','The rep asks a question before responding to the concern','No concern was raised'],
 ['Next step','Both sides agree on an owner and a date','The buyer ended the process']]},
 {k:'table',h:'A scored example',p:'Sample discovery call. Two Yes marks from three eligible checks gives 2/3.',head:['Check','Mark','Evidence'],rows:[['Current process','Yes','04:10 “Walk me through last month’s report.”'],['Cost of waiting','Yes','09:32 “It’s about three hours every Friday.”'],['Concern explored','No','14:41 Answered the price, skipped the rollout'],['Next step','No opportunity','Buyer is choosing a new team lead first']]}],
'objection-handling':[
 {k:'table',h:'Common objections and a first question',p:'Use the question to find out what’s behind the words. Then answer that.',head:['Objection','Often about','Ask first'],rows:[
 ['“It’s too expensive.”','Budget, value or a cheaper quote','“Too expensive compared with what?”'],
 ['“We’re happy with what we have.”','The effort of switching','“If you could change one thing about it, what would it be?”'],
 ['“Now’s not a good time.”','Another project, or low priority','“What needs to happen before it would be?”'],
 ['“I need to talk to my boss.”','Missing information or authority','“What will they ask you first?”'],
 ['“Just send me an email.”','A polite exit, or real interest','“Happy to. What should it answer for you?”'],
 ['“We tried this before.”','A bad rollout','“What went wrong last time?”'],
 ['“I’m not interested.”','Bad timing or a bad fit','“Fair enough. Is it the timing, or not a problem you have?” Ask once.']]},
 {k:'steps',h:'The pattern underneath',items:[['Pause','Let the buyer finish, then wait a beat. People often add the real reason.'],['Clarify','Ask one question. Repeat back what you heard.'],['Answer that','Respond to the concern they confirmed, and check whether it settles it.']]}],
'discovery-calls':[
 {k:'table',h:'20 discovery questions',p:'Pick five or six before the call. Follow the answers instead of the list.',head:['To learn about','Ask'],rows:[
 ['The trigger','What prompted you to look at this now? · Who raised it first? · What happens if nothing changes this year? · What have you tried?'],
 ['The workflow','Can you walk me through the last time? · Where does it slow down? · Who picks it up next? · What do you do by hand?'],
 ['The impact','How often does that happen? · Who has to wait? · What does it cost in a normal month? · What gets dropped because of it?'],
 ['The decision','Who else will want a say? · How did you buy the last tool like this? · What would make this an easy no? · Is there a date you’re working toward?'],
 ['The next step','What would you need to see in a demo? · Who should be there? · What should we have ready? · Does Thursday at 10 work?']]},
 {k:'exchange',h:'When the answer is vague',p:'“It’s a bit of a pain” is an opening. Ask for a recent example instead of moving to the next question.',rows:[['Buyer','“Reporting is a bit of a pain, honestly.”'],['Moves on','“Got it. And how many users do you have?”'],['Follows up','“What happened with the last one?”']]}],
'sales-coaching-plan':[
 {k:'table',h:'The plan on one page',p:'A worked example for Jordan. Replace the behavior and the counts with your own.',head:['Week','Manager does','Rep does','Record'],rows:[
 ['1','Reviews five similar calls','Listens to one of them alone','Baseline: 2 of 6 explored'],
 ['2','Plays the buyer in two role-plays','Practices the question aloud','The words the rep chose'],
 ['3','Listens to two flagged clips','Flags two attempts','What the buyer said next'],
 ['4','Counts eligible calls again','Picks a clip to share','6 of 9 explored. Keep going']]},
 {k:'list',h:'Before you start',items:['The goal is something you can hear on a call','It comes up at least a few times a week','The rep agreed to it','You know how you’ll count it','The review is already on the calendar','You’ve picked a strong example to share']}],
'sales-one-on-one':[
 {k:'table',h:'The 25-minute agenda',p:'Keep pipeline updates for another meeting, or they’ll take all of this one.',head:['Minutes','Topic','Ask'],rows:[['0–5','Last commitment','“Where did you get to try it?”'],['5–10','Listen to one exchange','“What was the buyer deciding there?”'],['10–15','Talk about the reply','“What changed after you said that?”'],['15–22','Role-play twice','“Try it again, your own words.”'],['22–25','Write it down','“What will you do, and when do we check?”']]},
 {k:'exchange',h:'Notes worth keeping',p:'Three lines are enough for you both to remember it next week.',rows:[['Trigger','When a buyer raises timing'],['Action','Ask what’s driving the deadline'],['Review','Friday the 14th, two clips']]}],
'talk-to-listen-ratio':[
 {k:'table',h:'Work it out',p:'Rep talk share is rep minutes divided by rep plus buyer minutes. Leave silence out.',head:['Call','Rep','Buyer','Rep share'],rows:[['Discovery','12 min','18 min','40%'],['Pricing','12 min','8 min','60%'],['Product demo','21 min','9 min','70%']]},
 {k:'prose',h:'Is there an ideal ratio?',ps:['You’ll see figures around 43:57 quoted online. They come from one vendor’s call data and mix many kinds of conversations, so treat them as a reference, not a target.','Your own calls are a better guide. Compare discovery calls that led to a next step with ones that didn’t, then listen to a few from each group.','A rep can hit any ratio and still miss the point. Forty percent talk share with no follow-up questions is just a quiet call.']}],
'cold-call-opening':[
 {k:'table',h:'Seven openers to adapt',p:'Use your real name and a reason that’s true. Try each one on at least 20 calls before you judge it.',head:['Situation','Opener'],rows:[
 ['Asking permission','“Hi Lee, it’s Sam from North. Can I take 20 seconds to say why I called?”'],
 ['You noticed something','“You’re hiring four account executives. How will you review their first calls?”'],
 ['A referral','“Alex thought you’d know who looks after onboarding. Is that you?”'],
 ['Same role, same problem','“I talk to a lot of sales managers who can’t get to their call reviews. Is that familiar?”'],
 ['Second attempt','“I called Tuesday about call reviews. Did I catch you at a better time?”'],
 ['Following an email','“I sent a note about new-rep coaching. It’s fine if you haven’t seen it.”'],
 ['Wrong person','“Sounds like I’ve got the wrong desk. Who would you ask about this?”']]},
 {k:'compare',h:'Small changes that help',left:['Tends to stall',['“How are you today?” to a stranger','Pretending to know them','Pitching through the answer','“Did I catch you at a bad time?”']],right:['Worth trying',['Say who you are and why, right away','One question, then stop','Offer them an easy way out','Agree on a time before you hang up']]}]
}
