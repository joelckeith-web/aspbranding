// Transcript of the Dec 9 workshop replay (YouTube rgGAbhOsaqA). Generated from the
// captions in Ryan's Descript edit, one entry per speaker turn (long turns split at
// about 50 seconds). One mis-hearing at 54:03 corrected against the audio.
// Two prices the captions misheard ($12.50, $38.50) corrected 2026-12-17 to the published $1,250 and $3,850.

export const REPLAY_TRANSCRIPT: { time: string; speaker: string; text: string }[] = [
 {
  "time": "0:03",
  "speaker": "Ryan Estes",
  "text": "Alright, welcome to AI for Founders, I'm Ryan Estes. This is the number one AI Founders show on Spotify, and I found out yesterday we're number two on Apple. Which I love to see that. So here, we harmonize the singularity, humanize the robots, and we ask GPT for the Christmas gifts we need. Or better… I guess what I've been doing is, you know, asking GPT for a list of presents I can just get at Costco. I'm a one-stop shopper this year for the holidays. Today we are talking to Joel Keith. He is the CEO of ASP. He is an expert in service industry, or I'm sorry, home service marketing, and is going to walk us through… well, actually, Joel, I'll let you describe. What are we gonna learn today?"
 },
 {
  "time": "0:49",
  "speaker": "Joel Keith",
  "text": "Thanks, I appreciate it. Yeah, so at ASP, we do home service, companies, marketing. We really like to focus on the growth system aspect of it, so the difference between just throwing some ads up and advertising versus Building systems inside the business that helps you understand why your marketing is set up the way it is, helping teach you if you don't know. About the marketing, about trades, and then how to make sure there's attribution for everything that's coming in. So, when you're sitting down and making your budgets, you're sitting down and kind of allocating how much money is going to get spent in different places to drive more leads, you know what your leads cost, what your acquisition costs are, and that system's constantly feeding and giving you that clarity, so… Today, we're gonna focus on when a customer asks AI who they should call in a home service business, and if it names your company."
 },
 {
  "time": "1:43",
  "speaker": "Joel Keith",
  "text": "Now, this is geared towards home service businesses for today's kind of presentation. However, this is something that if you have any local service business, or you have just in business in general, it sells stuff online. This… there are universal aspects to this that you can apply, to help make sure the foundations of getting found in AI search is set up for you."
 },
 {
  "time": "2:04",
  "speaker": "Ryan Estes",
  "text": "Very cool, and I love using, kind of like, home service business as an exemplar for all of us trying to get more recommendations from chat, from Claude, from Perplexity, largely because home service business have the added complexity of locality, you know, so it's the near-me component that makes it even more advanced. So, you know, a lot of this stuff, I'm hoping, is gonna, like, spill over into the projects that we're working on. Cool. Joel, maybe talk about the tech stack you're gonna use today. And then, actually, I do want to give a couple of bullets here and shout-outs to some of your work. Joel's helped an HVAC company break past $3 million after 2 years stuck, added 33% revenue in 90 days for another HVAC company, and is an official House Call Pro affiliate partner. So, Joel, I didn't get to welcome you to the show, but thanks for doing this, man, this is really cool."
 },
 {
  "time": "2:54",
  "speaker": "Joel Keith",
  "text": "Yeah, I'm excited, I appreciate being here."
 },
 {
  "time": "2:57",
  "speaker": "Ryan Estes",
  "text": "100%, and for the folks that are listening to the podcast, we've got a live guest in attendance as well. I'm gonna do my best to field questions from the chat as we get going. But, Joel, why don't you kick us off, buddy?"
 },
 {
  "time": "3:10",
  "speaker": "Joel Keith",
  "text": "Yeah. So, I'm gonna run through a lot of information today, just real quick, kind of, like, the tech stack that we're using today. So, we are going to be using Claude, for this session. This, is going to be universal to any LLM, your drug of choice, whatever it is. You can still use this same system inside of that. I just personally like Claude a little bit more, just for various reasons, but we've seen, obviously, massive, increases in capabilities, qualities, through a bunch of different AIs that are out there right now. So, whether you like Gemini, whether you like GPT, Perplexity, whatever it is, or if you like local models. This can still work inside of those models. So, what you're gonna see, kind of over the next… hour or so, maybe 45 minutes is, we're gonna do two real audits."
 },
 {
  "time": "4:00",
  "speaker": "Joel Keith",
  "text": "So, we've got an HVAC company and a home remodeling company that we're gonna use as examples. Using only what, the customer would see. So this is not any connected back-end data or anything like that to give us extra insights. This is strictly just basic run-of-the-mill searches that you can do on LLMs. We're gonna go through real AI answers, what AI's saying about them, who they are recommending instead, if it's not them, and kind of how it's pulling that information, what it's reading. The audit prompts that I'm going to use today, are gonna be yours. There's gonna be a link at the end, I have a QR code, you guys can scan it, you'll be able to download the entire folder structure, and then you can upload it, and it'll run just like how it is, going to in this live workshop. And then also at the end, once you do that for yourself, it's gonna help give you a 30-day plan of how to start building these foundations for your business as well."
 },
 {
  "time": "4:50",
  "speaker": "Ryan Estes",
  "text": "Great."
 },
 {
  "time": "4:52",
  "speaker": "Joel Keith",
  "text": "So… ask why AI first? So, customers aren't just typing in basic searches anymore. They're asking longer queries. My furnace quit. Why… who should I call? That answer usually gets answered inside of the map pack. So if you look at Google search results, you type in a keyword phrase, you're looking for a local home service company, you're gonna get the map pack, which is, like, you know, 3 people, and then one sponsored result now. Usually people who have, you know, kind of the highest ratings, things like that, somebody that's in close proximity to you. But now we're also including Google AI overviews, AI modes, and then now people are using the LLMs as well. So, if AI doesn't know your business, you're not going to be on the shortlist of companies that this person might be able to reach out to and call. One thing I do want to point out."
 },
 {
  "time": "5:43",
  "speaker": "Joel Keith",
  "text": "that no one can promise you a specific spot in AI Answers. This is something, this is a system that you do, this is ongoing maintenance to make sure that when you do have the opportunity to gather that impression, or to gather that spot, that you show up as often as possible. It is not a guarantee of you know, oh, pay me, you know, $5.99 a month, I'll guarantee that you're in all the AI overviews. That's not how that works. So, we'll keep that in mind for today. Alright, AI doesn't make this stuff up from nothing. it reads specific places. Your Google Business Profile, which is gonna be where your MapPack comes in, like we talked about, and that's where AI gets the basic facts about you. Your website, which is where it learns what you do, where you do it, and if anyone should trust you. And then also the rest of the web for, like, reviews, directories, local news, trades group, things like that."
 },
 {
  "time": "6:35",
  "speaker": "Joel Keith",
  "text": "So, fix what goes in, and what comes out will follow. You know, Ryan, I'm sure you're familiar with the term good data and good data out, and that's essentially what we're doing here. We're putting good data into this machine, so when somebody is making a query against that data, they got good data coming out. So that's the whole concept for today."
 },
 {
  "time": "6:51",
  "speaker": "Ryan Estes",
  "text": "Yeah, I love it, and one of the things I'm really interested in is kind of where SEO and GEO kind of, like, fork. I guess, I mean, is GEO the official terminology for it now? But whatever, like, LLM search is, like, what are the differences or maybe the changes that you should, like, implement for for LLMs. You know, one thing in particular is, like, as the LLMs get better and better and better, the memory gets better, the memory gets longer, you know, so… where in Google, you might say, like, hey, I need a HVAC company near me, where now, it's like chat already kind of knows who you are, where you are, and I wonder how… so I guess the, you know, anytime that there's, like, a certain variable that's very specific to LLM, I'd love to underline that, those points."
 },
 {
  "time": "7:38",
  "speaker": "Joel Keith",
  "text": "Yeah. So, short answer is, you know, a lot of people, especially when, you know, all this AI search stuff became, like, a really big deal, everyone was saying SEO is dead, and that is just the farthest thing from the truth. Everything that you're gonna hear about today has grounded principles inside of SEO. So… AEO, GEO, you know, whatever tag you're using for it, does not replace the need to do proper search engine optimization. So, SEO is a good foundation, AEO, GEO stuff, is just kind of more so… more so gearing the type of content you're creating in order to help rank better in those searches."
 },
 {
  "time": "8:17",
  "speaker": "Ryan Estes",
  "text": "Great."
 },
 {
  "time": "8:18",
  "speaker": "Joel Keith",
  "text": "Yeah, and we'll definitely talk about that more today as well."
 },
 {
  "time": "8:21",
  "speaker": "Ryan Estes",
  "text": "Okay."
 },
 {
  "time": "8:22",
  "speaker": "Joel Keith",
  "text": "Alright, so we're gonna go through a checklist real quick of what, you know, we, my agency, ASP, what we check in every single audit that we do for all of our clients or potential clients. Look at the row that says answers. Plain answers to real customers' questions. Most sites do not have them. No prices, know how fast you can… how fast could you get here, know what happens when you show up. You'll see both sides of this today. One of the business is actually putting real prices on its site, and AI is able to quote them, and the other one doesn't. You know, and then AI instead goes to a competitor who does. So, we ask 3 AI questions about every business. Most people type in their own business name, they see themselves come up, and they think, oh great, I'm being mentioned, that's fine. That's a… that's a mistake. AI will always find you if you give it the right context and you give it the name. So, when we ask three things, right?"
 },
 {
  "time": "9:13",
  "speaker": "Joel Keith",
  "text": "One, does it get you right? Two, does it name, you when we leave your business name out? And that's the one that really is going to bring in new customers. And then three, who is it actually reading? Because the pages that, that leave you out are going to end up being your to-do list of where you need to get listed. So, I want to be really clear about one other thing, too. Claude makes mistakes. Every LLM that you pick, every AI search and overview, it makes mistakes inherently. It'll fill in information without verifying it first. Even when you've already fed it a ton of context and information, sometimes it'll still kind of create its own, unless you go back and check it. So, it is absolutely important that… to remember this is a tool, it's not a replacement for anything, it's a tool to use, and you need to verify that information yourself with With a human in the loop for any workflow that you have. So, when we originally tested this in preparing for the webinar today, it couldn't open the Google profile, the Google Business Profile."
 },
 {
  "time": "10:10",
  "speaker": "Joel Keith",
  "text": "So, it pulled numbers against BirdEye, which is a review software that had their information listed. And with just the name that we input, it actually pulled a completely different company and started building, you know, all of this based on a different company. So… Again, just an example, you have to make sure it's going and getting the right information from the right place. Make sure you check your work. here's the whole process that we go through, 7 steps. On a small business, this really only takes probably about 20, maybe 30 minutes at the most. On a larger business, with a lot of pages, a lot of locations, we've seen it take up to anywhere from, like, an hour to two hours. And this is both time… you know, having Claude go and pull the information, verifying the information, so for the entire process. So we ran… we kind of preloaded some of these back on Monday this week, so we're not just sitting here watching Claude think for forever, trying to figure out what the answer is."
 },
 {
  "time": "11:03",
  "speaker": "Joel Keith",
  "text": "But we're gonna go through this process step-by-step so you can see, you know, how it's relaying this information to us."
 },
 {
  "time": "11:10",
  "speaker": "Ryan Estes",
  "text": "Quick question, you mentioned the Google Business Profile. Are the LLMs kind of, like, prioritizing that information? So, for example, for a home service company, obviously that geographic location, Google Business Profile is really important, but if we have service agencies or software companies do you recommend at also creating a Google Business profile?"
 },
 {
  "time": "11:32",
  "speaker": "Joel Keith",
  "text": "So, it kind of depends. So, if there is a local element to it, I think it's always beneficial. I think that any business probably should have a Google Business profile, for the simple fact of the more times that your business is listed online, and it has the correct information across all those different listings online, that builds credibility with anything searching for it. So, whether it's Google pushing you for search engines results, if it's LLMs pushing you for its, you know, query results. the more confirmation it can have across different sources, the more confident it is delivering that information to the one making the query. So, if you have the ability to do it, I always recommend doing it. Especially for home service, it's not even a question if you don't have a Google Business Prof, or you neglect it and don't get reviews."
 },
 {
  "time": "12:22",
  "speaker": "Joel Keith",
  "text": "You're… you're gonna struggle, a lot to try to grow your business."
 },
 {
  "time": "12:28",
  "speaker": "Ryan Estes",
  "text": "Perfect."
 },
 {
  "time": "12:29",
  "speaker": "Joel Keith",
  "text": "Alright, so… kind of a little bit of background on, you know, LLMs. I'm not sure how familiar everyone is here with utilizing LLMs on a regular basis, but… Usually, most people build a workflow in, like, a string of prompts. You paste one in, you wait, you copy the answer, you paste the next one in. You don't necessarily need to do that anymore. So, up until about, you know, March of this year, a standard window was about 200,000 tokens. Or about 150,000 words before you kind of eat up all your memory, and then you have to start a new chat. the Cloud models now can take a million tokens. So, you're talking over half a million words per conversation on some of the paid plans. So, this allows us to essentially Build in, you know, longer prompts, one prompts, that allow you to work through every step in order, versus having to go in and just keep giving instructions one after another."
 },
 {
  "time": "13:22",
  "speaker": "Joel Keith",
  "text": "And that, that always took up a lot of time and effort for us. But the way that you can build it out is… if you want to see, kind of, like, where this can go, you've probably seen the tools that can promise a whole AI team. We have, like, Grokbot and stuff like that now, too. we build ours inside of Claude more intentionally, so we have actual org charts. This is a little outdated, it's actually much larger now, but this is something that we use inside of our agency. So we have, you know, specific roles that are the humans kind of checking all of the information, and then utilizing the tools underneath. So, you know, for example, you have me, strategy, account management. priorities, final approval. We have, you know, Adam, who works as, like, our paid media lead, so he handles everything with paid media. But inside of that, we have agent teams that help us do a lot of the fulfillment work."
 },
 {
  "time": "14:12",
  "speaker": "Joel Keith",
  "text": "And then we go through, like, the research, the competitor analysis, aggregation of data, and then we're able to take that information internally and say, okay, this makes sense, this doesn't make sense, or this is wrong, we should do the campaign this way instead. But it takes a lot of that, time spent inside of the agency that's just handling data and aggregating, and is able to put it in a… A package that's a little bit easier to work through, so we can be quicker and more efficient with our clients."
 },
 {
  "time": "14:41",
  "speaker": "Ryan Estes",
  "text": "Great. In this, is it color-coded, so basically the tan are humans, and the green are agents?"
 },
 {
  "time": "14:48",
  "speaker": "Thomas Greco",
  "text": "Right."
 },
 {
  "time": "14:50",
  "speaker": "Joel Keith",
  "text": "For the most part, yep. So, we do have… yeah, all of the… all the tan ones are specifically for humans. Green ones are, like, the specialist work, and then the purple is kind of independent review. So this is going to be… this actually can live both as a human and also as an AI agent. So, for example, like, when we're talking about, you know, our internal tools for, you know, SEO and AEO, and we're creating content, AI does the work… a lot of the work of the information gathering and the content creation. And then we use that based off of our copywriter, who goes in and then checks all the work, makes sure everything's accurate, make sure everything looks good. We make sure it aligns with our client's, you know, brand, the way that they talk, their language, their overall flow, everything that they say, and then we, you know, push that out to the client."
 },
 {
  "time": "15:41",
  "speaker": "Ryan Estes",
  "text": "Great. One follow-up question with Google Business Profiles, too, from Brett. He said, is it worthwhile to create multiple Google Business Profiles in different cities that we service?"
 },
 {
  "time": "15:51",
  "speaker": "Joel Keith",
  "text": "Yes, so… there's kind of two answers to this. I'll give you the one… the right answer, and then the answer that I give my clients. So… according to Google's guidelines, your… your business profile should be set up for a place that, people would specifically come to, like an address people can show up to. However, I don't think they put a whole lot of weight into this, as far as whether or not you get flagged. So, I have plenty of clients who we have Multiple locations that no one shows up to, that we use as service area locations, if they don't want their address shown. They're all the same company. And then we just have kind of the different addresses showcasing so we can help rank better in that location. So, for example, I have one client that, is in Seattle."
 },
 {
  "time": "16:43",
  "speaker": "Joel Keith",
  "text": "They service, about 12 different counties around Seattle. I think they have 7 Google Business profiles. you really only… you only really need, at minimum, one, but I think we… we set up seven, so that way every single place that they have across those 12 counties has someone that's close and local to them. The problem that you end up running into for that is review aggregation. So, it works for them because they do, upwards of 800-900 jobs per month, so they have a whole lot of opportunity to bring in reviews. you can have the positions there, but if they don't have enough reviews, your rankings are gonna… it's gonna be super difficult to rank in that area. So, just kind of keep that, you know, in the back of your mind. Like, yes, you can add the proximity, which is great, but if you… if your business profile doesn't have a ton of reviews going to it on a regular basis and has a good rating, it's probably not gonna do a whole lot."
 },
 {
  "time": "17:43",
  "speaker": "Ryan Estes",
  "text": "Cool."
 },
 {
  "time": "17:44",
  "speaker": "Joel Keith",
  "text": "Those are great questions, though. Alright, so this is what, it's gonna look like, so before we start. We're gonna be using the exec file, again, that you're gonna be able to download at the end. It looks at those 7 things, your website, your listing for your Google profile, what AI's saying about you, who AI names when a customer asks, the pages AI is reading, your strengths and gaps, so it'll do a full SWOT analysis for you, and then help you write your first 30 days' worth of tasks and plan. This is a little bit of deviation from how we handle clients coming in. Again, like I talked about earlier, we like to have back-end access to all your Google profiles, your business profile, your analytics, your Search Console, your tag manager, like, all of that stuff to be able to aggregate more specific data. This is, again, just very high-level overview. This is what the public sees when they search for you, but at least gives you a really strong starting point of, kind of, where to go from here."
 },
 {
  "time": "18:35",
  "speaker": "Joel Keith",
  "text": "So… That being said, we'll move right into the first audit. I have no affiliation with any of the companies that we're going through today. I had Claude literally pick two random companies across the nation, and these are the two that they chose. This is the first one, this is Air Comfort in Fort Collins, Colorado. I'm not here to pick on them, this is just using an example to say, like, hey, this is how a lot of customers' businesses are set up. Here are some, you know, very common things that we see, and here's a great, you know, set of steps in order to fix it. So, we're gonna drop in the file, Give me one second here, let me drop that file in. And as we do this, like I said, we're gonna go through and we're gonna watch, kind of go step by step, on… on dropping this all in."
 },
 {
  "time": "19:24",
  "speaker": "Ryan Estes",
  "text": "Great, and everybody, we're just going to assume you kind of understand skills files and things like that, and Claude, if you don't, then feel free to raise your hand in the chat, or if you have a specific question, and we can kind of unpack it a little bit."
 },
 {
  "time": "19:37",
  "speaker": "Joel Keith",
  "text": "Oh, come on."
 },
 {
  "time": "19:38",
  "speaker": "Ryan Estes",
  "text": "I suppose there's the serendipity, too, that Claude shows something in Fort Collins, Colorado, which is just down the road from me."
 },
 {
  "time": "19:47",
  "speaker": "Joel Keith",
  "text": "How far is that from you?"
 },
 {
  "time": "19:48",
  "speaker": "Ryan Estes",
  "text": "You know, it's about an hour. It's about an hour north. But… it's incredible."
 },
 {
  "time": "19:56",
  "speaker": "Joel Keith",
  "text": "Awesome. Alright. I mispasted the file, but we're in it now. So, what it's gonna do is it's just reading through the file real quick, and what… it's gonna… it's gonna start with the first 5 questions, okay? It's just gonna be basic questions that we're answering about the business. Now, again, I've kind of aggregated some of this information ahead of time, so you're not sitting here watching me kind of look through it, but we're gonna paste in business name, the trade that they work in, which is gonna be HVAC, their location, so their town and state, their website address, and their main phone number. This is the basic aggregated information we're gonna start with. And we're gonna watch what it pulls up. So… So Would you like me to proceed? When you ask about them by name. again, the AI application is gonna know exactly who they are. The real trick is, when you don't have a specific company name in there, are you the ones being cited?"
 },
 {
  "time": "20:48",
  "speaker": "Joel Keith",
  "text": "Right? And that's what we're taking a look at today, so… Would you like to proceed? Yes. Alright. So, good news first, they do have a real page for every service. So, we have furnace repair, furnace install, boilers, AC mini-splits. They have town pages, so location pages, those are, really big. So, kind of like going back to the question about Google business profiles, this is also a great thing that you can do on your website. Have a location with the services that you provide about that location. Make sure it's not a copy and paste of every single location page, and just swapping out the actual city name. There needs to be unique value and unique, wording, copywriting about that location to help differentiate. One of the big… core updates that Google just finished, actually, last month, or doing another one this month, was taking a look at, spam and unhelpful content."
 },
 {
  "time": "21:44",
  "speaker": "Joel Keith",
  "text": "And having a duplicated locations pages and only swapping out the city name, but everything else is the exact same, is the exact thing that they're flagging as spam content, and it's gonna essentially derank that pretty heavily."
 },
 {
  "time": "21:58",
  "speaker": "Ryan Estes",
  "text": "Beautiful."
 },
 {
  "time": "21:59",
  "speaker": "Joel Keith",
  "text": "So what's missing? We got no FAQs. That's a really big problem, too. Frequently asked questions are something that LLMs like to quote a lot, especially when you start asking about specific businesses. That's a lot of information they can pull. So let's take a look at their actual website real quick. This is Air Comfort. In Colorado. Overall, yeah, I definitely… personal opinion, could definitely use some updates as far as the design elements of the website. But one of the things I wanted to point out here is this first paragraph, which is the first, like, real set of text To go through on the website. It just dives straight in about the company. One thing that I think is really helpful, especially for home service businesses, is to focus on the customer and the customer's needs, and less about you as the business, especially some of the initial information."
 },
 {
  "time": "22:50",
  "speaker": "Joel Keith",
  "text": "Because at the end of the day, especially for HVAC company, right? Let's say, it's freezing in Colorado, right? You've got the mountain air coming off, and, you know, it's snowing, and your heater goes out. And they're sitting in there, with their family, in their living room, on their phone, trying to search for someone to come take a look at their furnace. Do you think they really care about whether or not your company does commercial, you know."
 },
 {
  "time": "23:11",
  "speaker": "Ryan Estes",
  "text": "Why?"
 },
 {
  "time": "23:11",
  "speaker": "Joel Keith",
  "text": "ton units on top of, you know, buildings? No, they don't. They want to know, how quickly can you be here? Can it be fixed today? My family's freezing, right? And I want to do it without being charged an arm and a leg for it. Do you have good reviews? Are you going to show up when you say you want to show up? So, kind of pivoting some of your copywriting to make sure it's forward and focused on the consumer versus just your company can make a big deal as far as conversion rate optimization for your website. Let's go back here. One of the other things I really like to check out is, the phone check. Right? So, your website can look great on desktop. You go through it, everything is formatted well, you know, there's emergency service, click to calls, like, that's great, we have form submissions and things like that, which is nice. But over 80% of users especially for home service businesses, are on their phone when they're searching."
 },
 {
  "time": "24:05",
  "speaker": "Joel Keith",
  "text": "So, kind of a down and dirty way that I like to check it, without actually pulling out my phone and looking at my phone and seeing whether or not they are ranking well, is you can take this screen and you can shrink it down. Hopefully it's changing for you guys as well. It is not…"
 },
 {
  "time": "24:21",
  "speaker": "Ryan Estes",
  "text": "Oh, there it is, yeah. There it is."
 },
 {
  "time": "24:22",
  "speaker": "Joel Keith",
  "text": "Just taking a second to update. So, as you can see, as you go down, and you shrink the page size down, you'll see the design change. So, this is basic website design. You have what's called viewpoints or breakpoints, so as the screen size changes, your website should be optimized for multiple screen sizes. So this is essentially what it looks like on mobile. So you got the hamburger menu up here, you got your click-to-call, which is great. But you want to make sure all of this is formatted well. The most important information is up front, up near the top, that it's loading properly, so the performance of that website is going to be a big deal."
 },
 {
  "time": "24:59",
  "speaker": "Ryan Estes",
  "text": "Yeah. And what about design, too, Joel? I mean, this is a beautiful website in 2014. You know, does updated design, does that kind of factor into getting recommended?"
 },
 {
  "time": "25:12",
  "speaker": "Joel Keith",
  "text": "Design, doesn't factor into being recommended, because when LLMs are pulling it, they're not looking at what your website looks like, they're looking at for the information on the website. Okay. So for… for me, the design element comes into whether or not someone is going to convert when they click that link in AI Overviews. So… if I'm up next to a newer website that's got reviews up front, tells me the review count, they have 4.8, 4.9 stars with 500 reviews, and I see this one, and I'm like, I don't know how many reviews you have, what your rating is. You know, I see number one, but that's, you know, number one priority. That doesn't mean, you know, number one for anything important. Yeah. So, those are the kind of design elements that we would, you know, kind of focus on and change to help with the conversion rate of someone who lands on your website."
 },
 {
  "time": "26:01",
  "speaker": "Ryan Estes",
  "text": "Love it. One quick question, too, about the structured data and schema, which is kind of like."
 },
 {
  "time": "26:05",
  "speaker": "Joel Keith",
  "text": "I mean?"
 },
 {
  "time": "26:05",
  "speaker": "Ryan Estes",
  "text": "part of the factor of the output. For a while, I know people were trying to make LLMs.txt files a thing, where basically you're adding structured data specifically for LLM bots. Is that… did that get rude? Is that kind of best practice now?"
 },
 {
  "time": "26:21",
  "speaker": "Joel Keith",
  "text": "So… the way that I look at it… so, the official answer, if you look at Ahrefs, which is a major SEO platform that's used. Across the world. they did a study, I think it was over 100,000 different websites, and only 7% of those websites did an AI crawl the LLM's text file. So, I look at it as… It's super easy. It'll take Claude 2 minutes to draft it up, if that, and you drop it on your website, and it's there, and you have it. Great. If it ever gets cited, great. But it's not something that's gonna dramatically increase your presence on AI searches, no."
 },
 {
  "time": "27:07",
  "speaker": "Ryan Estes",
  "text": "Okay."
 },
 {
  "time": "27:08",
  "speaker": "Joel Keith",
  "text": "Cool. So we… we did that. We're gonna do the… the phone check in Claude real quick, so we're just gonna put in the phone check. So it's gonna run through this process and tell us what it found. So, kind of already talked about it. It is built to resize, for phones, which is great. The header has a tap to call, which is crucial. When we look at the phone. Can you tell what they do, where, and how to call? Is a call button easy to hit with a thumb? Is there one clear next step, or several competing ones? Like, do you have a lot of call to actions? Or is it just, you know, you're… You're clicking to call, you're clicking to submit a form to get more information, whatever it is. And then, is there a proof near the top, which is what we talked about. Like, do they have reviews? Do you show the license number? Do you see real photos of the business? You know, when we look at this, obviously, this is not a real photo."
 },
 {
  "time": "28:01",
  "speaker": "Joel Keith",
  "text": "In the business, right? We want to make sure that we're having as much authenticity as we can. So… The other thing is, you know, we won't spend too much time on this, but PageSpeed Insights is a free tool. We ran it through here. It's all through Google. You can go to PageSpeed Insights, PageSpeed Insights, just in Google Search, it'll pull it up. But this essentially ranks your website on performance, and you can switch between mobile and desktop. And we see we got 46 for total performance, that means it's just gonna load really slow. There's probably a lot of large Graphics or video files on there that are slowing the loading speed down, and that always impacts whether or not someone's gonna convert with you. Look at desktop, desktop wasn't much better. You know, it shows the other ones, you know, are green. We like to see, overall, everything be at least a 95 and above."
 },
 {
  "time": "28:52",
  "speaker": "Joel Keith",
  "text": "we have some websites that actually hit, like, 99. Hitting 100 is very rare, but if you get above 90 or 95 for, you know, all of these markers, you're in a really good spot."
 },
 {
  "time": "29:03",
  "speaker": "Ryan Estes",
  "text": "PageSpeed. That web page drives me crazy."
 },
 {
  "time": "29:07",
  "speaker": "Joel Keith",
  "text": "Yes."
 },
 {
  "time": "29:08",
  "speaker": "Ryan Estes",
  "text": "It's like, if I'm really upset at my page speed, and I've tried, you know, a day or two trying to get it optimized, I'll drop Google in there, be like, Google's not even at 99!"
 },
 {
  "time": "29:17",
  "speaker": "Joel Keith",
  "text": "Yep, 100%. Yeah, and it factors in so many things. I can't tell you how many times I've spent, like, how many, you know, how many nights I've spent just, like, screenshotting the whole page of all the things it says it's done wrong. I put it in the clause, but okay, how do we fix this? How do we fix this? And we'll go through and we'll make those changes, and then we get a worse score. And I'm like, how did you get worse?"
 },
 {
  "time": "29:37",
  "speaker": "Tana Wilhelm",
  "text": "It doesn't matter."
 },
 {
  "time": "29:38",
  "speaker": "Joel Keith",
  "text": "Makes sense."
 },
 {
  "time": "29:38",
  "speaker": "Ryan Estes",
  "text": "I know."
 },
 {
  "time": "29:40",
  "speaker": "Joel Keith",
  "text": "So I think there is some sort of, like, you know, when it scans, how fast it, you know, ranked at that time of the scan. Like, there is some, you know, variables in there that I don't fully understand, but again, if you get above a 90, 95 on all of those, you're in a really good spot. I would just leave it."
 },
 {
  "time": "29:57",
  "speaker": "Ryan Estes",
  "text": "Is there…"
 },
 {
  "time": "29:58",
  "speaker": "Joel Keith",
  "text": "Points are not worth it."
 },
 {
  "time": "29:59",
  "speaker": "Ryan Estes",
  "text": "Is that weighted in any way? You have kind of, like, a different criteria of scoring, performance, accessibility, best practices, and SEO."
 },
 {
  "time": "30:08",
  "speaker": "Joel Keith",
  "text": "Yeah, so, I… SEO, accessibility, and performance are the ones that I focus on the most. Best practice kind of handles itself if you handle those other ones. you know, best practice is probably, like, if you've got a video on your website, don't host it on your website, host the video on YouTube, and then drop it in an iframe instead. You know, drop that link in onto your page instead. So that way, when someone goes… when the page loads, it's not loading this giant 3-minute brand video that you have. It's just loading this small string of code that's an iframe that's pulling from YouTube. Massive differences. So, all your files, all your images, if you have a ton of images, make sure that they're, like, set up for, like, WebP format instead. They'll shrink the file size down, but they'll still look good on a website."
 },
 {
  "time": "30:53",
  "speaker": "Ryan Estes",
  "text": "Great. Cool. And, you know, when I put in my website in here, I'm seeing my SEO is at 100, but it has the Agentic browsing criteria, 2 out of 3, so it's… I'm not performing as well as AirComfort, although AirComfort only has 2 criterias, it looks like they're being judged on, so…"
 },
 {
  "time": "31:11",
  "speaker": "Joel Keith",
  "text": "Yeah, and this… this Agentic browsing is actually really new. I haven't even done a ton of research on it, so that's still something that, you know, we're trying to dive into. Google did roll out, you know, updates for Search Console over the past few months as well, to where now you can see your impressions in AI overviews. So again, if you have your own website for business, and you don't have Google Search Console, it's absolutely free. Go sign it up, go sign up for it, get your profile created, connect it to your website, and use that to monitor and track, because it'll show you what pages people are going to, how much impressions you're getting, your click-through rates, all of that stuff that's super important for you to understand about your business and its performance online. It's all free, so… Go do that, because that's going to help you make better decisions."
 },
 {
  "time": "31:55",
  "speaker": "Ryan Estes",
  "text": "You know, they just added a generative AI tab within the Search Console as well. Any idea what that's kind of looking at?"
 },
 {
  "time": "32:05",
  "speaker": "Joel Keith",
  "text": "the Generate AI tab. And you're talking about in Google's Search Console?"
 },
 {
  "time": "32:11",
  "speaker": "Ryan Estes",
  "text": "In Google Search Console, yeah, I mean, I think it was, like, a couple of days ago. I don't know if you had a chance to kind of poke around in there, but it's… it says, like, you know, on the left-hand column, it says, like, Generative AI under Core Web Vitals, is it? Or… It's somewhere… But I saw it the other day, and I was like, that's interesting, that's new."
 },
 {
  "time": "32:31",
  "speaker": "Joel Keith",
  "text": "Yeah. I did see a couple people online talking about it. I haven't dove into that one either yet. They said, I know they have the AI Performance tab, but the new generative AI one, I'm not entirely sure. It may be just splitting out the difference between, there's two different AIs in Google when you search. You can go into AI mode, and then you have AI overviews. Those are two separate things. So that's probably what it's doing, is generative AI is the AI mode, whereas for, like, a traditional LLM. And then you have AI overviews, which is, you know, part of your traditional search results."
 },
 {
  "time": "33:04",
  "speaker": "Ryan Estes",
  "text": "Yeah. I mean, it's fascinating, too, like, how this stuff is changing. I mean, yesterday, Google changed their homepage. that it's basically AI search now. If you go to google.com, it looks like ChatGPT."
 },
 {
  "time": "33:16",
  "speaker": "Joel Keith",
  "text": "Yeah. Yeah, and that's part of the big updates that they're rolling out, too. They've got another core update this month. They typically do not do two core updates in a row. They just finished one in November, and then they got another one coming out this month, which… it makes my job really busy, you know? Constantly trying to figure out what they're changing, and then how to adjust for it."
 },
 {
  "time": "33:37",
  "speaker": "Ryan Estes",
  "text": "Sundar is keeping busy, as well."
 },
 {
  "time": "33:40",
  "speaker": "Joel Keith",
  "text": "Yes, 100%."
 },
 {
  "time": "33:41",
  "speaker": "Ryan Estes",
  "text": "Cool, one quick question from the chat, too, from, From Tana, she says, what does LMN, the acronym you mentioned, stand for? And I'm not sure if you mentioned LMN, I should… probably I misspoke, and I said… I was saying LLM, which would be Large Language Models, which is… kind of the frontier labs would be ChatGPT or OpenAI, Anthropic and Claude, Perplexity, Grok. meta, so just basically the AI that you're accustomed to."
 },
 {
  "time": "34:13",
  "speaker": "Joel Keith",
  "text": "Yep. Cool. We're gonna move on to step two, so taking a look at the Google Business Profile. So while it's doing this, you know, we have it open, so we're taking a look here. One of the big things about a Google Business Profile is when you… when you do an initial optimization of it, you know, as long as there's no major changes in the business, everything should be pretty set and pretty good to go. Your big focus is just continuing to upload images of your team, your crew, your jobs, projects, whatever it is, before and afters. and then making sure that you're getting good reviews. They used to have FAQ sections on Google Business Profile, they don't anymore. Everything's been pretty much removed, so you don't have to stay on top of that. You're just focused on your reviews and making sure your business information is accurate. But, essentially, AI overviews are going to repeat what your Google Business Profile says."
 },
 {
  "time": "35:09",
  "speaker": "Joel Keith",
  "text": "Like I said, it's a big part, especially in local service businesses, of what it's pulling from. So… If the profile's vague, the answer is going to be vague as well. And we see it right here. Locally owned HVAC business specializing in design-build services, sheet metal fabrication, and building automation. If you read that, as someone who is looking for a residential HVAC contractor, that sounds like they focus on commercial, they focus on large systems, they do custom metal fabrication for those large systems. Probably not for me. But if we look at their website, we saw residential is right here. Commercial's right here. They have commercial right here. So, it's kind of a split of, like, who are we… who are we gearing our, our ICP to, our ideal customer profile, and how are we building our marketing based off of that? So, many HVAC companies, you know, geared towards both."
 },
 {
  "time": "36:01",
  "speaker": "Joel Keith",
  "text": "Residential commercial have their ups and downs, both sides, but… You know, make sure that when you're… you're building out your profile, that this is you know, very specific and informative. So… If we look at the phone number, too, 490-1458. That's different than the homepage on the website. Now, there could be a reason for this. It may just not be incorrect information, it may be that they're using a tracking number for Google Business Profile, which is totally fine. We use tracking numbers on GBPs all the time. We just want to make sure that when you're looking through it for your business, that's intentional. Because what an AI overview is going to see is they're going to see two conflicting phone numbers, and they're going to want to know which one's correct. Now, most of the time, they'll list both numbers, so you should be fine, but again, if there's not any specific reason for them to be separate, make sure that they both match."
 },
 {
  "time": "36:53",
  "speaker": "Joel Keith",
  "text": "That information matching across is a big deal. They have several, Wrong screen. They have several one-star and two-star reviews, when we look through them. None of them have been responded to. That's a big red flag. Any review that you get that is a valid review. Needs to be responded to, whether it's a 1 star, whether it's a 5-star, and you respond as quickly as possible, because when we look at 1-stars. And we see, oh, looks like they've got unsafe drivers. There's two one-star reviews about drivers cutting them off and doing stuff like that. Doesn't have any bearing on them as a business and, like, how they perform their job, but people are gonna see that, be like, what kind of person is that? You know, who am I letting in my home? Those are big things that, like, if you responded to a review and said, you know, something along the lines of, like, whatever, hey, I'm so sorry you didn't see, like, blah blah blah, like, we'll make sure to contact our driver, this goes, you know, against our policies, we definitely want to make sure everyone's safe on the road."
 },
 {
  "time": "37:48",
  "speaker": "Joel Keith",
  "text": "That shows that you care about the business. And you care about the reviews that people are giving you. And then the good reviews, obviously, you want to thank them for taking their time out to giving you a review, because it's definitely helping you as a business. Cool. Alright, now we want to ask, does AI get their information correct? So we're going to move on to step 3 here. I ask, what does AI say about the business? Now, we did ask about them by name, so being named here in this step doesn't count, but what matters is whether the facts are correct, and that's what we're trying to check. So… Facts are mostly right between these, these four models. We have GPT, we have AI mode, we have AI Overview for Google, and then Gemini as well. This is 1995, right address, right services, but I would say look at the tone, especially with ChatGPT."
 },
 {
  "time": "38:41",
  "speaker": "Joel Keith",
  "text": "I would be… I would do a little bit more homework before hiring them for a major installation and replacement."
 },
 {
  "time": "38:45",
  "speaker": "Ryan Estes",
  "text": "Ouch."
 },
 {
  "time": "38:47",
  "speaker": "Joel Keith",
  "text": "Yeah. So, immediately, I'm moving on to someone else."
 },
 {
  "time": "38:51",
  "speaker": "Ryan Estes",
  "text": "Right?"
 },
 {
  "time": "38:53",
  "speaker": "Joel Keith",
  "text": "It's a… it's a… it's a hedged recommendation. It got hedged recommendation. Hedge recommend… recommendation. Say that? That's fast."
 },
 {
  "time": "39:00",
  "speaker": "Ryan Estes",
  "text": "It's all passive-aggressive from ChatGPT there."
 },
 {
  "time": "39:03",
  "speaker": "Joel Keith",
  "text": "Right."
 },
 {
  "time": "39:04",
  "speaker": "Ryan Estes",
  "text": "do a little more homework."
 },
 {
  "time": "39:08",
  "speaker": "Joel Keith",
  "text": "If I was hiring HVAC for my data software, you know, Gemini did two different passes, one recommended them, one wouldn't say or give a recommendation for it. So, yeah, you're gonna get results. You know, based on how you asked it, when you asked it, things like that, but out of those 4 or 5 results, all of them were mostly negative, right? So now we know the sentiment about our brand online through AI modes is negative. We probably need to do some things to fix that."
 },
 {
  "time": "39:38",
  "speaker": "Ryan Estes",
  "text": "I mean, this seems like a five-alarm fire. There's a lot of negative going on here."
 },
 {
  "time": "39:44",
  "speaker": "Joel Keith",
  "text": "Yeah, 100%."
 },
 {
  "time": "39:45",
  "speaker": "Ryan Estes",
  "text": "Yeah."
 },
 {
  "time": "39:46",
  "speaker": "Joel Keith",
  "text": "And we've worked with, with companies, too, that, like, the reason they hire us is because they have a negative sentiment online, especially through LLMs, and they bring us in to help correct that. And it's not through trying to remove Google Business reviews, we don't do that. We don't hire people to do that, we don't recommend people to do that, but we can go in and we say, okay, here's all the negative things AI is saying about you, we address them all head on. Here's how we build the content, here's how we build the copy, here are the pages that need to go out, we need to do this press release, we need to post these blogs, whatever it is, to help start to turn around that information that's online to showcase, again, being truthful about everything. But showcase that, like, hey, there doesn't need to be a negative sentiment. Here's… here's accurate information for the LLMs to start building on."
 },
 {
  "time": "40:33",
  "speaker": "Ryan Estes",
  "text": "100%."
 },
 {
  "time": "40:34",
  "speaker": "Joel Keith",
  "text": "Alright, so now we're gonna move into step 4, and this is the questions… That the customer asks. This is the one that brings in new customers. So this is simulated off of no business name in the question, okay? They don't know that we're talking specifically about air comfort, this is just… Asking the questions, who are the best HVAC companies in Fort Collins, Colorado? Who would you call and why? My furnace stopped working in Fort Collins, Colorado. What company should I call? And how much does it cost to replace a furnace in Fort Collins? And how should I… who should I call for a quote? Okay? When we're looking at this, 0 of the 22… Wow. … you know, responses, the people that were named, they were not in there. So, Yeah, look at who was named. Fort Collins, Heating and Air Conditioning, Balance Point, Horsetooth Heating, that's a name, Allen Service, Lion Home Service, Homegrown Heating."
 },
 {
  "time": "41:32",
  "speaker": "Joel Keith",
  "text": "Air comfort was not mentioned. Right? So that's, again, this is just another indication, okay, we've got a lot of work to do. You know, we need to make some adjustments."
 },
 {
  "time": "41:44",
  "speaker": "Ryan Estes",
  "text": "Quick question from Tana, what's a hedged recommendation? How is it created?"
 },
 {
  "time": "41:48",
  "speaker": "Joel Keith",
  "text": "So, a hedge recommendation is like, it's not giving it a positive one, right? So it's just like, hey, you could hire these people, but you could also, like, something is giving you some options, some alternative options, if you will. There are definitely, definitive answers that AI will give. If there is a very clear winner. For a recommendation, it absolutely will say, hey. I would go with this company. Here's why. They have great reviews. This is the problem you're trying to solve. They have examples of all these different jobs they did that solved that exact problem that you're looking for, right?"
 },
 {
  "time": "42:23",
  "speaker": "Ryan Estes",
  "text": "And that's really what we're trying to work towards, because, I mean, you know, the difference… Google will recommend you, and they'll put 4, you know, purple links above you, and 3 competitors beneath you, but if ChatGPT, which is, like, kind of our best friends in some weird ways, knows this really well, is like, you should go with these guys. You're gonna do it every time."
 },
 {
  "time": "42:43",
  "speaker": "Joel Keith",
  "text": "Yep, 100%. And that's, like, honestly, that's a kind of perfect segue to what you're saying, Ryan, into what we're talking about next, and it's the, again, it's the type of queries that people… are pushing into the search engines now, and into the LLMs. So we've done some work ahead of time across a couple different fields. We did HVAC remodeling and flooring, all different industries that we service quite heavily. On the left is what people type into Google. So, traditional short keyword phrases, like AC repair near me, those have about 200,000 searches per month across the U.S. Those still matter. AI overviews still show up on those results. But when people ask ChatGPT or AI modes, they talk to it like they're conversating with a person. So, a lot of the times, especially I do this too, is if there's something wrong with an appliance or something going on with my house, I'm usually giving symptoms of what's going on to the LLM to try to help give me more information about what's happening."
 },
 {
  "time": "43:45",
  "speaker": "Joel Keith",
  "text": "What do I need to be prepared for? So, you have my AC stopped blowing cold air, and it's 105 out. Who in Phoenix can come out today?"
 },
 {
  "time": "43:53",
  "speaker": "Ryan Estes",
  "text": "Yeah."
 },
 {
  "time": "43:53",
  "speaker": "Joel Keith",
  "text": "That's the type of queries that we're getting now. So, you want to make sure that your content is geared towards answering questions like that. But, I mean, not every question is worth chasing. So, and this one could save you a lot of money, especially if you're, you know, bidding or advertising, or you have a marketing company that you pay and that you're working with. Not every question is worth chasing. My furnace quit in, you know, my town, right? X town. Who do I call?"
 },
 {
  "time": "44:21",
  "speaker": "Thomas Greco",
  "text": "That's."
 },
 {
  "time": "44:21",
  "speaker": "Joel Keith",
  "text": "great one to chase, yeah? Who are the best HVAC companies in the whole state? Rarely is that someone looking for services, like, right where you're."
 },
 {
  "time": "44:30",
  "speaker": "Thomas Greco",
  "text": "Hold on one second, I gotta mute this microphone for now."
 },
 {
  "time": "44:33",
  "speaker": "Joel Keith",
  "text": "It's a little too wide for a local shop."
 },
 {
  "time": "44:36",
  "speaker": "Thomas Greco",
  "text": "Give me a second."
 },
 {
  "time": "44:37",
  "speaker": "Ryan Estes",
  "text": "Oh, hey, Thomas? Thomas, you mind hitting mute, buddy? Oh, I gotcha. Sorry. Go ahead, Joel."
 },
 {
  "time": "44:47",
  "speaker": "Joel Keith",
  "text": "How much does a furnace cost? You know, partly, that could be a good, a good query based on kind of where they're at in their buying process. So it's definitely something you can answer on your site. You might even get cited and get picked up. We asked statewide questions for Air Comfort 2. 0-6. It's not the problem. It's just not their fight. So, this is all, you know. My judgment from just kind of running through this work. So, who is AI Reading? We're trying to find the actual cited sources that AI is using. When giving us this information. This is actually a pretty important step here in this process, because what this is doing is telling us what AI is searching, and it gives us the roadmap of where we want to make sure our information is listed on, right?"
 },
 {
  "time": "45:37",
  "speaker": "Joel Keith",
  "text": "So… We open every page the AI cited and count how many mentioned the business, okay? 4 of the 42 pages, actually mentioned them. Of the 42 pages that were cited by the LLMs, only 4 of them actually mentioned Air Comfort. And where they sit, kind of, on those pages, their positioning. 8th, 18th, 13th position, so they're way far down, and they're not going to be seen by people that are scrolling down these options. Those are all based on ranked by reviews. So, again, reviews are playing a critical part into whether or not they are showing up."
 },
 {
  "time": "46:19",
  "speaker": "Ryan Estes",
  "text": "Go."
 },
 {
  "time": "46:19",
  "speaker": "Joel Keith",
  "text": "And then we can look at the ones that are leaving them out, right? The pages that are leaving them out here. So you got Consumer Affairs, Houzz, Thumbtack, BirdEye. This right here is your list. This is the list of where to go put your business on now. You can go, usually sign up for these pages, and get a profile, create one for your company, you type in your name, address, and phone number, you get listed, and it's there, it exists, and now when AI is crawling them, you're at least in the fight now, versus not being in the fight before."
 },
 {
  "time": "46:47",
  "speaker": "Ryan Estes",
  "text": "Great."
 },
 {
  "time": "46:49",
  "speaker": "Joel Keith",
  "text": "So, this is, just kind of an overview of the types of pages that ChatGPT likes to cite. I would take this information as ever-changing, so take it, you know, with that caveat. This isn't just for Fort Collins results, this is 240 links ChatGPT cited when we asked who to call across HVAC, remodeling, and flooring in, like, 6 different cities. So more than half of were lists in directories, not the business's specific website. So getting, again, onto those lists of, hey, you know, the HOWs, the consumer affairs, the BBB, all that stuff, is important for showing up in AI search results. Alright, so we're gonna move into step 6. One thing that we like to do, is not just hand you a report card. We want to actually do a full SWOT analysis to tell you where to start. So we're gonna move into step 6 here."
 },
 {
  "time": "47:40",
  "speaker": "Joel Keith",
  "text": "Which is our strengths and gaps. Alright, so we can see right away, strengths, business since 1995, paid for every service, which is good. AI does get their facts right, but again, we talked about they're just not showing up as nearly as much as they need to. So, the biggest gap, from what I see, is the Google business profile. And that would be my first move. Rewrite the description so it speaks to homeowners as well. Add the right categories, make the phone number match the website if it's, you know, unless it's intentional for the tracking to be different, add real photos, and then ask every single time you finish a job for a review. No matter what. The website's already kind of doing its job. The profile here is a big reason why it's being held back. I know this is a lot of information. If you want a SWOT analysis like this, to help with your business and what you're doing, your Google business profile, your website overall, if you want, you can, just type the word call in the chat."
 },
 {
  "time": "48:40",
  "speaker": "Joel Keith",
  "text": "We'll flag it, and I'll reach out to you, and we'll find a way to get scheduled."
 },
 {
  "time": "48:44",
  "speaker": "Ryan Estes",
  "text": "Yeah, Joel, should I drop your calendar in there, too, if people just want to reach out to Joel? I'll put that in there, and maybe I'll put the audit kit in there now, which is a little bit early, Joel, but since we're kind of coming up on time, I want to make sure that if people… have an opportunity, they can jump on your calendar and get the… and get this skill, because that's… that's what I… I'm really looking forward to. Going deep on this on the projects and putting this in there."
 },
 {
  "time": "49:09",
  "speaker": "Joel Keith",
  "text": "For sure."
 },
 {
  "time": "49:10",
  "speaker": "Ryan Estes",
  "text": "Yeah."
 },
 {
  "time": "49:10",
  "speaker": "Joel Keith",
  "text": "And we'll move straight into step 7, too. That way, if everyone has a hard stop, you know, we can… We can at least get you the information and see the full picture here. And then those that want to stick around and talk through it, you know, feel free to. But this is the next 30-day plan from everything we just talked about, right? We're going to rewrite the profile description, lead with residential heating and cooling for the Google Business Profile, we're gonna ask every job for reviews. the website, make sure that we're adding all the FAQs to all the service pages that we can, home pages, locations pages, everywhere you can put an FAQ, I would do it. And then claim it or update the listings that AI is already citing. That's an easy task list for the first 4 weeks, you know, after doing this analysis. And it's gonna make a big impact in getting you guys in the right direction."
 },
 {
  "time": "50:02",
  "speaker": "Ryan Estes",
  "text": "Amazing. And then, you know, assuming that we go in there step-by-step and knock each one of these tasks off, how soon should you expect to see results, and then how do you measure those?"
 },
 {
  "time": "50:13",
  "speaker": "Joel Keith",
  "text": "Yeah, so it's hard to say. I will, you know, people like to ask the same question of SEO. It's like, okay, well, if I hire you and you come in and do SEO for my company, like, you know, I want leads, like, within the next 30 days. Is that realistic? And the answer is no, absolutely not. SEO is going to take 8 to 12 months before you're really starting to see some significant results. AEO, AI Overviews, tends to be much faster. We've launched… we've worked with brand new businesses. We've got one right now out in Arizona. They launched their business in April. They hired us in September, where we launched a brand new website for them. It's a home inspection company. They were kind of doing inspections here and there for the first couple months before they hired us, just based on, like, them, their guerrilla marketing and stuff. I think they were doing, you know, maybe between $2,000 and $3,000 a month, just getting started, which is still pretty good."
 },
 {
  "time": "51:06",
  "speaker": "Joel Keith",
  "text": "within 90 days, actually it'd be a little less than 90 days, so we start at the end of September, they are starting to dominate a lot of the AI overviews, in their area. They only have, I think, maybe, like, 12 reviews, so they're still very new to this process. Wow. But between… about $2,000 a month in ad spend, and the massive amount of content that we're able to put out for them, the website that we build, and all the citations and everything that we're correcting for them, getting them out there. They finished the month of October, or I'm sorry, the month of November, at almost $15,500 in revenue for the month. So, you're talking a 5X increase, over the matter of about 45 to 60 days."
 },
 {
  "time": "51:53",
  "speaker": "Ryan Estes",
  "text": "That's great, because SEO, it was just, like, a frustratingly long process. I mean, well worth it, well worth it. But, you know, again, we want, you know, everything yesterday, so that's… it's encouraging to know that the LMs move a little bit faster."
 },
 {
  "time": "52:08",
  "speaker": "Joel Keith",
  "text": "Yeah, and a lot of that has to do with your plan and your process, too. Like, if you do, you know, just these items, like, you're not gonna start dominating AI overviews in 30 days or 45 days. Like, this is the foundational piece. You get the foundation right, and you continue to build on top of that. You continue to put out, you know, good content, good blogs, you're, you know, posting videos on YouTube, or, like, you're running social media. Like, all of that stuff takes into account everything that you're doing. And whether or not you're going to be, you know, ranking higher and higher. So, definitely keep that… keep that in mind, that this is an ongoing process and constant maintenance that needs to be done."
 },
 {
  "time": "52:42",
  "speaker": "Ryan Estes",
  "text": "Great. Amazing. Is this a good place to kind of open up for questions too, Joel, or is there anything else you want to make sure we hit?"
 },
 {
  "time": "52:49",
  "speaker": "Joel Keith",
  "text": "Yeah, we had that other audit. I mean, really the difference, between the two, again, the other business had these things in place. And it was show… they were showing up for, like, 90% of AI overviews, with just these simple things. It wasn't even like their business had this, like, very significant SEO or AEO plan going. It was roughly the same thing. They had a little more… a few more, and better ratings and reviews, so the quantity was better, and then the higher SAR rating was very helpful. But they had their GBP built out, they had FAQs on their website, things were, aligned up properly. And it was, like, 90… I'd say 92% of AI overviews, were picking them up and listing them as someone that they should consider for home remodeling."
 },
 {
  "time": "53:35",
  "speaker": "Ryan Estes",
  "text": "Great."
 },
 {
  "time": "53:35",
  "speaker": "Joel Keith",
  "text": "Again, keep that in mind, that, like, these simple steps can make a big impact for your business."
 },
 {
  "time": "53:40",
  "speaker": "Ryan Estes",
  "text": "Cool. Amazing! Okay, if anyone has any questions, please put them in the chat. Joel, that was fantastic. Definitely everybody pick up that audit kit and run it against your business. I kind of want to check directories and see if anyone's saying I cut them off in traffic. There's not a 0% chance that that's not true."
 },
 {
  "time": "54:03",
  "speaker": "Joel Keith",
  "text": "I don't have a branded vehicle."
 },
 {
  "time": "54:05",
  "speaker": "Ryan Estes",
  "text": "Okay, Brett's got one. What's the monthly cost for the services you mentioned for the inspection company? Maybe a ballpark, if you're comfortable giving numbers?"
 },
 {
  "time": "54:17",
  "speaker": "Joel Keith",
  "text": "Yeah, so, we have kind of two different divisions, depending on what you need for your business. Inspection companies are usually, owner-operated. So there's inspection companies that we have that work with, Home Inspector SEO, which is a division of ASP. You can go to HomeInspectorseo.com. And see our pricing listed there. Most of it is somewhere between $500 to $1,000 a month, for services. At, our main agency, ASPbranding.com. This is more for people that are doing between 1 and 3 million a year. They have larger ad spend budget, they need kind of this, like, fractional CMO that helps them, like, with budgeting, with strategy, market strategy, you know, competitor analysis, things. A lot more in-depth in building the systems in your business versus just basic advertising. Prices, you know, we have… website and AEO prices as little as $1,250 a month, and then we have, you know, our growth package, which is $3,850 a month."
 },
 {
  "time": "55:16",
  "speaker": "Joel Keith",
  "text": "So we have some steps in between there, but it just really depends on what your business needs. We have companies that Are with us that, you know, are on that lower tier, that $700, $500, $750 a month. And then we have, clients that are coming up on $16,000, $17,000 a month in admin costs, and then they have their marketing budget on top of that, so it just kind of depends on where you're at with your business."
 },
 {
  "time": "55:38",
  "speaker": "Ryan Estes",
  "text": "Would you kind of consider this to be kind of primary function? You know, if people are thinking about scaling up from 1 million annually to maybe 3 or 3 to 10, and they're probably looking for ads and iterating with AI on ad spend. But it seems to me that, like, if if you're not responding to, like, reviews, and LLMs are giving you zero recommendations out of 20 instances, this is probably something you should do before that. Would you agree with that?"
 },
 {
  "time": "56:05",
  "speaker": "Joel Keith",
  "text": "Yeah, so, It kind of depends on where you are at as a business and where you want to go with it, whether you're trying to scale it just because you want a bigger business and make more money, whether you want it to be generational, you hand it to your kids. If you want to build it super lean and then sell it. Obviously, all of those are going to come into, like, how you structure this, but foundations are always, you know, very key to what you're doing. even if you're building a business super lean and you want to sell it in 2 or 3 years, having some of those foundational pieces are going to look good when somebody's doing a, you know, an SDE or an EBITDA report or something to figure out whether or not they want to acquire you. But I would say it's mostly important for anyone that's like, hey, I want to be in this business more than 2 or 3 years, absolutely. Like, there's no skipping this step. Like, do the foundational pieces now, so in 10 years, you're not having to worry about it."
 },
 {
  "time": "56:57",
  "speaker": "Joel Keith",
  "text": "You know, for example, we have a… we have someone we're working with right now, didn't do the foundational pieces. They were making millions and millions year over year. Google Ads has… and the core updates for SEO have just crushed them so much that right now they're having a really difficult time, because they only had one lead source. And now their business is, like, at, like, high level, high threat level that they might go under. because they didn't put the foundations in place. So, it's absolutely important that if you're willing… if you're wanting to be in the business more than, like, 2 years, 3 years, do the foundational pieces."
 },
 {
  "time": "57:32",
  "speaker": "Ryan Estes",
  "text": "Yeah, and these are assets, obviously, that you own, which is search. It's like, you have the capability to answer all these questions, to get the recommendations. Timetables are going to be variable, but something you build on over time, and you own that asset, as opposed to, like, ads, or social, or anything where you're kind of renting audience space, you know, ads especially, because to your point, you know, algorithms change, and if everything… all of your kind of go-to-market motion depends on that algorithm and it's changed, then, like. Boy, you're in a scramble real quick."
 },
 {
  "time": "58:04",
  "speaker": "Joel Keith",
  "text": "Yeah, 100%, especially with paid advertising. You want to make sure that you have more than just one lead channel. So you want multiple lead channels. Just like you hear all the, you know, the business gurus and stuff, people that are very wealthy, they're, like, always have multiple streams of income. Same thing goes for business. You always want multiple streams of leads. You never want just one lead. As soon as that dries up, like, you're… you're gonna be floundering. But even the point that you said, too, about, like, owning your data, like, that's something that's really important to us, and I definitely would say if you're considering hiring a marketing company, us or not. You should absolutely be asking, before you sign any contract, who owns my stuff? Your business should own all the data, should own all the Google Ads accounts, the analytics, the tag managers, all of that stuff. Like, don't let another agency create it for you, and then keep them as an admin. and be able to kick you out of that if you decide to leave or, you know, end your contract."
 },
 {
  "time": "58:56",
  "speaker": "Joel Keith",
  "text": "You should absolutely own every single piece of data, license, and all of that through your own business."
 },
 {
  "time": "59:01",
  "speaker": "Ryan Estes",
  "text": "Agreed. This has been great, Joel. Kind of wrapping up here, unless there's any other questions in the chat, but these are great recommendations of things to do. Is there anything that people should definitely not do? And perhaps that's, like, what they used to call black hat tactics, or things like that, trying to game the system. Is there anything that people should be aware of that they should not be doing?"
 },
 {
  "time": "59:27",
  "speaker": "Joel Keith",
  "text": "Yeah, that's a really deep question, and I know we want to wrap it up quick, so I won't dive too deep into that. I would say probably steer clear of services that you pay to remove bad Google reviews. I've seen that go very poorly for a lot of companies. And very rarely do you find someone that actually can do it. When using AI to help create content, don't just… put out the AI slop. There are so many websites that absolutely tanked just this past month because Google went through and slapped them all as AI trash, and they lost their rankings. If you look at every single one of our clients' Google search results, only two of our clients in one specific industry had any hit, and it was very minimal. So even though we're using AI a lot to generate content for them, it goes through all of our systems and processes, and it goes through a human for copywriting, that it's being put out as helpful, educational, there's value to it, and Google finds that valuable and continues to rank it higher."
 },
 {
  "time": "1:00:24",
  "speaker": "Joel Keith",
  "text": "So, keep that in mind, that don't just put out garbage, you know, make sure that you're putting out stuff that's helpful for the user and the people reading it."
 },
 {
  "time": "1:00:32",
  "speaker": "Ryan Estes",
  "text": "Amazing! Joel, this has been so cool, man, and I love the content you're putting out. People definitely check out ASPbranding.com for more about Joel's company, but also follow him on the socials, where he's giving away just absolute value bombs all over the place on the TikToks and Instagrams. Is there a best place for people to follow you online, Joel?"
 },
 {
  "time": "1:00:53",
  "speaker": "Joel Keith",
  "text": "Yeah, Instagram is great, Joel C. Keith is my personal, and then you can also, follow, Atomic Souls Productions, on, you know, all of the major platforms. And then, if you haven't already, I know some of you came from our newsletter. I have a newsletter as well. We, you know, send out stuff weekly. And this is a great plug, because I use Ryan's company to handle all of my newsletter. They're absolutely amazing. Inbox Alchemy has been incredible. So this is my free plug for Inbox Alchemy. But definitely, like. It's been fantastic, and we drop a lot of value into those weekly emails, so…"
 },
 {
  "time": "1:01:29",
  "speaker": "Ryan Estes",
  "text": "Tremendous. Thanks, Joel, and I'm gonna clip that and put it everywhere."
 },
 {
  "time": "1:01:33",
  "speaker": "Joel Keith",
  "text": "There you go."
 },
 {
  "time": "1:01:36",
  "speaker": "Ryan Estes",
  "text": "Tim asked, will a replay be sent via email? Absolutely, we'll send the replay. Also, for the folks listening on YouTube and Spotify and Apple, we will link up all Joel's links in the show notes, so you can definitely check this out and get the skill file and put this to work, put the skill to work for your own company, so you get the recommendations. And Joel, we'll do this, we'll do this again, because again, like we said, like. this week, there was massive changes to almost all of Google's platforms. So, things are moving quickly, and best practices change quick, but right now, this is kind of tip-of-the-spear stuff, so… Take it, use it, and I hope you guys are flourishing, or flourishing. Joel, thank you so much. Again, ASPbranding.com, thanks for doing this, buddy."
 },
 {
  "time": "1:02:20",
  "speaker": "Joel Keith",
  "text": "Thanks, Ryan, I appreciate you."
 },
 {
  "time": "1:02:21",
  "speaker": "Ryan Estes",
  "text": "Alright, and we'll end it right there. Cool. Ladies and gentlemen in the chat, thanks for joining us, this was great, a great turnout, I feel so bad I blew it with the Zoom link, but next one, we'll do it better."
 },
 {
  "time": "1:02:36",
  "speaker": "Joel Keith",
  "text": "Showbiz, baby."
 },
 {
  "time": "1:02:37",
  "speaker": "Ryan Estes",
  "text": "Yay!"
 },
 {
  "time": "1:02:38",
  "speaker": "Tana Wilhelm",
  "text": "Exactly."
 },
 {
  "time": "1:02:40",
  "speaker": "Ryan Estes",
  "text": "One minute before I log out of everything on every single browser, I'm like, naturally. Perfect. That's how we do it. But, Tana says, thank you, Tim says, thanks, no problem. We're gonna do this more. I know Joel's got a couple other workshops in the hangar, so we'll get those in the coming months. But, Joel, thanks a lot, buddy, and thanks, everybody, for listening in, and happy holidays."
 },
 {
  "time": "1:03:05",
  "speaker": "Joel Keith",
  "text": "Yeah, thank you, Ryan. You guys have a great holiday as well."
 },
 {
  "time": "1:03:07",
  "speaker": "Ryan Estes",
  "text": "Cool, alright. Bye, everybody!"
 },
 {
  "time": "1:03:10",
  "speaker": "Joel Keith",
  "text": "See ya."
 }
];

export const REPLAY_CHAPTERS: { time: string; seconds: number; label: string }[] = [
 {
  "time": "0:00",
  "seconds": 0,
  "label": "Welcome and introductions"
 },
 {
  "time": "3:10",
  "seconds": 190,
  "label": "What we're covering today"
 },
 {
  "time": "4:52",
  "seconds": 292,
  "label": "Why AI search comes first"
 },
 {
  "time": "8:22",
  "seconds": 502,
  "label": "The checklist: does AI get you right, and does it name you?"
 },
 {
  "time": "12:29",
  "seconds": 749,
  "label": "How ASP uses AI agents"
 },
 {
  "time": "15:41",
  "seconds": 941,
  "label": "Q&A: one Google Business Profile per city?"
 },
 {
  "time": "17:44",
  "seconds": 1064,
  "label": "Audit 1: an HVAC company's website"
 },
 {
  "time": "24:05",
  "seconds": 1445,
  "label": "Phone and page speed checks"
 },
 {
  "time": "34:13",
  "seconds": 2053,
  "label": "The Google Business Profile"
 },
 {
  "time": "40:34",
  "seconds": 2434,
  "label": "The questions customers ask AI"
 },
 {
  "time": "45:37",
  "seconds": 2737,
  "label": "Which pages AI cites"
 },
 {
  "time": "47:40",
  "seconds": 2860,
  "label": "Strengths and gaps"
 },
 {
  "time": "49:10",
  "seconds": 2950,
  "label": "The 30-day plan"
 },
 {
  "time": "52:49",
  "seconds": 3169,
  "label": "Audit 2: a home remodeler, the short version"
 },
 {
  "time": "53:40",
  "seconds": 3220,
  "label": "Q&A"
 },
 {
  "time": "1:00:32",
  "seconds": 3632,
  "label": "Wrap-up"
 }
];
