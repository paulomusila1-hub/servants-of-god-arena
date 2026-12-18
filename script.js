// =========================================
// 1. MOBILE NAVIGATION MENU TOGGLE
// =========================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Switch icon between hamburger (☰) and close (✕)
        menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    });

    // Automatically close the mobile menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.textContent = '☰';
        });
    });
}
// =========================================
// AUTHOR PORTRAITS FOR DOWNLOADS
// =========================================
const AUTHOR_IMAGES = {
    "Seth Omusila N": "images/seth-omusila.jpg",
    "Paul Omusila M": "images/paul-omusila.jpg",
    "Alfred Wabuko M": "images/alfred-wabuko.jpg",
    "Frank": "images/frank.jpg",
    "Charity Kadesa": "images/charity-kadesa.jpg",
    "Mishel Shapili": "images/mishel-shapili.jpg",
    "Litnerd": "images/litnerd.jpg"
};

function getAuthorCleanName(rawAuthor = "") {
    return rawAuthor.replace(/©|✍🏻|✍️/g, "").trim();
}

function getAuthorPhoto(rawAuthor = "") {
    const clean = getAuthorCleanName(rawAuthor);
    for (const key in AUTHOR_IMAGES) {
        if (clean.toLowerCase().includes(key.toLowerCase())) {
            return AUTHOR_IMAGES[key];
        }
    }
    return "images/default-author.jpg"; // Fallback image
}
// =========================================
// 2. LIVE EVENT COUNTDOWN TIMER
// =========================================
// Counting down to 90 Days of Watching and Vigils (12th January 2027)
const targetDate = new Date("January 12, 2027 00:00:00");

// Example for a fixed date later:
// const targetDate = new Date("December 31, 2026 21:00:00");

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    if (distance <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
}
// =========================================
// 3. SACRED WHISPERS: AUTO DAILY ROTATION & ARCHIVE
// =========================================
// Add new daily devotionals to the TOP of this list using YYYY-MM-DD format.
// Once a date passes midnight, it automatically moves into "Previous Sacred Whispers"!
const whispersData = [
    {
        number: "81",
        date: "2026-10-21",
        displayDate: "October 21, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 81",
        paragraphs: [
            "The Preacher says in his Proverbs, <em>\"Iron sharpens Iron\"</em>. This proverb can only survive in the arrangement of UNITY. If an iron decides to separate itself from the rest then, even though it has potentials of shining bright and cutting deep, it will remain dull and blunt.",
            "It is written in Hebrews 10.25 <em>\"Not forsaking the assembling of ourselves together, as the manner of some is; but exhorting one another: and so much the more, as ye see the day approaching.\"</em>  We are being reminded not to forsake ASSEMBLING TOGETHER. This is why we go to church. It is in assembling together that iron sharpens iron.",
            "Assembling together is an expression of UNITY. It is in these latter days that we see an upsurge of believers who despise gathering together. Many say things like, \"I don't need to go to church to serve GOD...I left church, I didn't leave GOD\" and such slogans.",
            "If you really didn't leave GOD then you will obey His Word. And His Word says, <em>\"Don't forsake the assembly of brethren as it is the custom of others\"</em>. Forsaking gathering together puts one in the category of OTHERS. In other words you can't confidently claim that you left the church and didn't leave GOD. You actually left both.",
            "It is in gatherings that the prophetic instruction for your destiny is released. In gatherings your burdens are shouldered. The experiences of others save you from years of making mistakes. It is in the assembly of brethren that we draw strength to seek and serve GOD more."
        ],
        takeaway: "If we truly desire to experience the glory of GOD in our days then it is expedient that we go back to the fundamentals of UNITY.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "80",
        date: "2026-10-10",
        displayDate: "October 10, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 80",
        paragraphs: [
            "UNITY is when believers have managed to be uniquely ONE. It is the intention of GOD that believers will be ONE even in the diversity of our ordinations.",
            "In the previous episode we saw that man was not created to be independent but interdependent. GOD made a Helper for the man who is distinct from the man  in many ways. The behavior, the development, the temperaments, the thinking, the perspectives of a woman differs from that of a man, yet GOD designed her to help man.",
            "How can this be possible? The LORD says, \"the man shall leave his father and mother and be UNITED to his wife and the two shall be ONE flesh\". They are different yet GOD designed them to prosper when unity is achieved. It means in diversity, ONENESS is still achievable.",
            "In the church GOD has given different gifts to different people. He has given different ministries to different individuals. This was not to divide the church but that each person would use their gift for the service of others.",
            "Apostle Paul spoke about this using the example of the human body. He said, \"though we are many members, we are one body...\". The eye is important and so is the ear, the leg and the hand. If any part separates itself from the body, it will not survive and the body too will be injured. It's true the eyes cannot touch but they need to see for the hand to touch. They need each other.",
            "Believers should rise to the place of understanding that our glory is in our unity. The best of us needs someone to shine our light. It's true Apostle Paul wrote many epistles, but without Barnabas and the other disciples Paul would not have been known."
        ],
        takeaway: "Barnabas went to seek for him and brought him to the company of brethren. It's in that company when they were praying together that the Holy Spirit spoke and said, \"Separate me Paul and Barnabas for the work of the ministry\".",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "79",
        date: "2026-10-09",
        displayDate: "October 9, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 79",
        paragraphs: [
            "When GOD had completed His work of creation, He looked at everything He had made and said that it was good. He however noted something that He said was not good it was that man was ALONE. It is in regards to this that GOD created a woman so that man will not be ALONE.",
            "It is in this light that we know man was designed to be INTERDEPENDENT. If man was self sufficient then he would have thought of himself as GOD. That is why to solve the problem of ALONENESS, GOD gave man a HELPER. This was to remind man that he needs help. He is not all sufficient, he is not all powerful, he is limited and so he needs help.",
            "Man was created in the image of GOD and in His likeness. When we look at how GOD works, we realize He doesn't work in ALONENESS. A clear example is in the book of Genesis where we see GOD saying \"Let US make man in OUR image and after OUR likeness...\". This is one of many examples where we see GOD working with His counsel and not in isolation.",
            "When the Word of GOD became flesh in the person of the LORD Jesus Christ, we see this pattern of working together continue. While praying for the disciples, the LORD Jesus says to GOD the Father, \"Let them(the disciples) be ONE as we are one...\". In His teachings, the LORD also once emphasized that, \"A house divided against itself cannot stand\"."
        ],
        takeaway: "GOD has drawn to us a pattern of walking in glory and that pattern is UNITY. If we forsake the UNITY of believers, then walking in glory in these latter days will be an high thing to contemplate.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "78",
        date: "2026-09-17",
        displayDate: "September 17, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 78",
        paragraphs: [
            "There are fundamental principles that every Christian is expected to embrace which seem to be so basic to be necessary yet they are the very building blocks that form the foundation upon which the Christian life is sustained. The greatest of these principles is LOVE.",
            "When we diagnose the expressions of glory by the men of GOD of old, we'll see that they emanated from the bedrock of Love. What motivated the LORD Jesus to heal the sick, raise the dead and speak for the oppressed was Love. He never did anything to be seen and it is why He often told those He did good to, to conceal what had happened.",
            "When the people were hungry and didn't have what to eat, the LORD multiplied bread and fish. This wasn't to show that He was powerful, but it was His love that couldn't allow the people go away hungry. Before He called Lazarus out of the tomb, He first wept and even the people around said, \"see how he loved this man...\". Glory can only be expressed by a vessel consumed by Love.",
            "Look at the Apostles of the LORD Jesus. They kept ministering to souls even when what they were receiving in return was persecution. The many miracles they performed was because of the great compassion they felt for the people.",
            "The prophet Moses was many times vexed by the children of Israel but He kept interceding for them and repenting on their behalf to stop the wrath of GOD. Why Moses didn't give up on a nation that was difficult to lead was because Love compelled Him."
        ],
        takeaway: "Glory can only be manifested in love and even our LORD Jesus said in John 13:35, \"By this everyone will know that you are my disciples, if you Love one another.\" Glory carriers are lovers indeed.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "77",
        date: "2026-09-12",
        displayDate: "September 12, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 77",
        paragraphs: [
            "It is worth to recap the fact that living a glorious life is basically allowing GOD to express Himself through a vessel. The intensity with which we reflect GOD is proportional to the weight of glory we exude. When GOD wants to invest Himself to a man, He prescribes a kind of life that this man must live.",
            "The prescription for a glorious life is made up of CONSECRATIONS. A man that GOD will reveal Himself through cannot live anyhow. There are laws that govern his lifestyle and this differs from man to man based on what GOD wants to do with that man.",
            "For a man that will carry the glory of GOD, there are words he will never speak, places he will never go, companies he will never keep. Their dressing, eating and every aspect of their lives are governed by the Spirit of GOD. Some of the things are not categorically sin but that is what GOD has required of them, if they'll walk effectively with Him. They are called consecrations.",
            "In our generation we want to do everything our way and expect to manifest God's glory. A pastor listens comfortably to secular music, a sister dresses skimpily, an intercessor is a glutton and we expect to reveal GOD.",
            "Some of us, as long as we are not breaking any of the ten commandments we believe we are good to go meanwhile sometimes what will launch us into the glory realm is, \"go sell what you have, give to the poor and follow me\". You see we have many believers who live like pagans except that they go to church and they expect to reflect GOD."
        ],
        takeaway: "Men of glory are men of many consecrations. There are many laws that govern their lifestyle. Many don't like to be regulated and it's why in the apportionment of glory, they are excluded.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "76",
        date: "2026-09-11",
        displayDate: "September 11, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 76",
        paragraphs: [
            "Brethren, GOD wants to use you. GOD wants to walk with you, yet not on your terms but on His. He knows the weight of glory that you need to bear for your assignment and He therefore has the prescription of the dealings you must endure.",
            "The dealings are supposed to break everything that will not allow GOD flow through a vessel. They are meant to bring self under subjugation.",
            "Sometimes the only dealing that will break your pride is an incident of shame. What will teach you empathy is hunger. Maybe what will teach you compassion is rejection. And perhaps the dealing that will teach you temperance is lack.",
            "If you meet a man that has gone through the dealings of GOD you'll hear statements like, \"Not my will but yours be done, I'm crucified with Christ, nevertheless I live, yet not I but Christ lives in me...\" Such are men that carry glory.",
            "There is no strong man like the one GOD has broken. The day Jacob was broken He  became Israel, a great nation. If GOD doesn't break you, you will be broken by the weight of your responsibilities. While God's breaking leads to glory, every other breaking only leads to destruction."
        ],
        takeaway: "Don't run away! When the LORD Jesus heard that Lazarus was sick unto death, He said, \"This sickness is not unto death but for the glory of GOD...\". Don't save yourself from that dealing, in the end your life will exude glory unto GOD.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "75",
        date: "2026-09-10",
        displayDate: "September 10, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 75",
        paragraphs: [
            "You know that the easiest way to escape the prison is for Joseph to fulfil the demands of Potiphar's wife, but GOD'S way is going through that same prison. In our generation we'll tell Joseph to save himself then when asked if that's not against God's laws we cunningly say, \"wisdom is profitable to direct\".",
            "No wonder the wisdom of this world is foolishness unto GOD and infact Apostle James says, the wisdom of the world is demonic. Wisdom is not running away from the dealings of GOD, it is knowing how to grow through them.",
            "Throughout the scriptures, there was never a man that GOD used that He did not prepare. The process of their preparation was always difficult. They went through hunger, rejections, beatings, defamations and it is through those that they manifested the glory of GOD so bright.",
            "We are a generation that runs away from the fire, we avoid going through the waters and it is why we're still in Egypt, yes, that spiritual bondage. In prophet Isaiah GOD confirmed that in the fire and in the waters He will be with us. Running away from these is running away from encounters that grant men candidature to glory."
        ],
        takeaway: "The only place we saw Shadrach, Meshach and Abednego with GOD was in the fiery furnace. If they saved themselves from that fire they would have forsaken their encounters. Unfortunately this is the story behind our inglorious lives.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "74",
        date: "2026-09-09",
        displayDate: "September 9, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 74",
        paragraphs: [
            "The CROSS is the ultimate pathway to GLORY. Any teaching that seeks to remove the cross from the equation of arriving at glory is deception. The cross is primarily for crucifixion and this has never been pleasant.",
            "Brethren, the custodian of ALL GLORY is the LORD GOD. For man to exude His Glory, it basically means GOD expressing Himself through that man. Before GOD can tabernacle that man, He must create an environment that is suitable for His habitation. And this is what the cross comes to do.",
            "For man not to take GOD'S glory, self must be crucified. GOD cannot reveal Himself through a man who is also full of himself. The default state of every man is that he is full of self and so when the cross is introduced, our selfish appetites, ambitions, ungodly desires begin to be decimated and yes, it is painful.",
            "Among the things that contend for the worship of man is SELF. While the greatest commandment is LOVE GOD WITH ALL YOUR HEART, SOUL AND STRENGTH, it's written that in the last days <em>men shall be lovers of themselves</em> more than of GOD. Self will never permit GOD to express Himself through a man and that is why before GOD uses a man, self must die."
        ],
        takeaway: "The saying of the LORD Jesus is true, \"Except the corn of wheat falls to the ground and dies, it abides alone\". Self preservation is the reason we have been unable to walk in the latter glory.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "73",
        date: "2026-07-28",
        displayDate: "July 28, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 73",
        paragraphs: [
            "The LORD Jesus once asked, <em>\"For what shall it profit a man, if he shall gain the whole world and to lose his soul?\"</em> Again He said, <em>\"For whosoever will save his life shall lose it: and whosoever will lose his life for My sake shall find it.\"</em> This shows the sacrificial life one subscribes to the moment he chooses to follow the LORD.",
            "Our sermons today seek to alleviate the sacrificial aspect of life a believer should embrace to follow Jesus. We talk more about what they will gain more than what they will lose. Many Christians are frustrated when their expectations to ONLY get things from GOD is not met and they even become enemies of GOD when they begin to lose things for Him.",
            "Friend, in walking with GOD you can lose families, careers, ambitions, positions, properties, friends and so on. If you came to GOD because you were told you will receive these things, they didn't tell you you can as well lose them. When the young rich man met JESUS, He didn't flatter him, He said <em>\"sell everything and give to the poor then follow me.\"</em> He couldn't do it, so he left sorrowful.",
            "The LORD Jesus said, <em>\"if you will be my followers, DENY yourselves, carry your CROSS, and follow me DAILY\"</em>. See the terms, DENY, CROSS and DAILY, they are all sacrificial terms. And of course they are not sweet, they are not easy, they are not a lucrative thing to desire but they are pathways to glory."
        ],
        takeaway: "Self preservation forbids you from walking in this way. It wants you to seek your comfort and end in oblivion.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "72",
        date: "2026-07-27",
        displayDate: "July 27, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 72",
        paragraphs: [
            "Heaven belongs to GOD and the earth He has given to men. In heaven there is no darkness, there's no sorrow, there's no pain, no hunger, no lack, yes and infact no death. The earth is the opposite. See pain, sorrow, calamities and many fashions of suffering. It is because satan and his cohorts were thrown on the earth and a decree was made, <em>\"woe unto the inhabitants of the earth and of the sea! for the devil is come down into you, having great wrath, because he knoweth that he hath but a short time.\"</em>",
            "Friend, if GOD wanted us to be comfortable and without any challenge He would have taken us all to heaven but He has deliberately stationed us on earth because of a divine mandate. WE ARE ON EARTH TO WORK not to indulge in pleasure. And this is the work _ <em>to destroy the works of the devil</em>. To lead a glorious life therefore one needs to be actively working on earth.",
            "This introduces us to another culprit that has hindered us from experiencing God's glory in our days. It is called _ <em>SELF PRESERVATION</em>. This is a fallacious approach to Christianity, that believers tend to avoid pain and suffering. Infact there are sermons that portray those in suffering as ungodly people. When GOD became man in Christ Jesus, He suffered because He was in the world. Why not you?"
        ],
        takeaway: "Is there any prophet in the scriptures who walked in glory without tasting sorrow? The Apostles whose writings we engage were scourged, imprisoned and even killed. The LORD Jesus told us that the WORLD will hate us because we are IN the world but not OF the world. Why are we looking for comfort when we should be working? In the attempt to run away from suffering (for doing good) many have run away from carrying the glory.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "71",
        date: "2026-07-26",
        displayDate: "July 26, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 71",
        paragraphs: [
            "It was the LORD Jesus that had his disciples begging Him to atleast eat something, yet He declined saying His meat is to do the will of His Father. It is the LORD that prayed until His sweat became as drops of blood. He was busy winning souls that He confessed <em>\"birds have nests, foxes have holes but the Son of man has nowhere to lay His head\"</em>",
            "We claim we are Christ like, He stretched Himself to fulfil God's will. He was always embarking on journeys from city to city, village to village and barely rested. There is a place in the Holy writ where He taught and healed people non-stop for three days. This is the LORD Jesus whom we look up to. But we don't want to stretch.",
            "If we do things ordinary, how can we manifest the extraordinary. A six year old in the days of our fathers knew many scriptures that a twenty nine year old in our generation. We do things without any enthusiasm and expect that the king of glory will fraternize with us to birth His eternal purposes! No, not so. An hour of a sermon and sleepers are already dreaming, the distracted are already on reels, oh, complainers are grumbling that it's taking long.",
            "How will we do eternal business if a sermon as short as one hour looks like a punishment to us? Some even claim long prayers are a result of lack of faith. Have you forgotten the whole night Jesus prayed to select His apostles? Was he faithless? What about Paul, a man that prayed in tongues more than the entire Corinthian church? Stretch!"
        ],
        takeaway: "Why do we need grace if every Spiritual activity we do can be accomplished in the flesh. Bro, you don't need grace to read one verse of the Bible, even unbelievers can. Why do we need the Help of the Holy Spirit if the things we are doing are what any other person can do conveniently? Glory is in a place where we must press into, we must stretch and yes, GOD has divinely enabled us.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "70",
        date: "2026-07-25",
        displayDate: "July 25, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 70",
        paragraphs: [
            "Weightier things are birthed through travails. Prophet Isaiah says in Isaiah 66:8 <em>\"Who has heard such a thing? who has seen such things? shall the earth bring forth in one day? or shall a nation be born at once? for as soon as Zion travailed, she brought forth her children.\"</em>",
            "This implies that without travailing, there's no bringing forth. The LORD Jesus told us that <em>\"from the days of John the Baptist until now, the Kingdom of heaven suffereth violence, and the violent take it by force.\"</em> If we will have access to the real tokens of glory, we must press into it. No one tapped into glory doing things haphazardly.",
            "There is spiritual nonchalance in our generation. We do things just to fulfil all righteousness. There's no doggedness in our Christianity as those of old. Not many are willing to stretch, not many can travail. It's possible to find believers who open their Bibles only once a week, pray when they feel, fast when in trouble, infact attend fellowship when begged. No wonder we cannot see God's glory.",
            "Men that manifest God's glory pressed into those dimensions. They prayed until men thought they were overdoing. They read the Bible many times over and over again that they could recite every word off head. They served GOD zealously as though they were receiving prompt rewards."
        ],
        takeaway: "No one wants to stretch any more. \"Pray for one hour,\" they'll say they're not machines. \"Fast,\" they'll complain about their health. Read the scriptures, they'll brag that they read a verse everyday. This convenient Christianity can not be trusted with the glory allotted for the latter house.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "69",
        date: "2026-07-22",
        displayDate: "July 22, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 69",
        paragraphs: [
            "Encounter with GOD is a non-negotiable requirement for one to walk in glory. No man manifested God's glory without a record of encountering Him. It is in those encounters that mortality mingles with immortality, natural with the supernatural, humanity with divinity. It is when Moses mingled with the presence of GOD that He came from the mountain, his face shining like the sun.",
            "Encounters are born in the place of seeking, and not just seeking but DILIGENT seeking. GOD says in Jeremiah 29:13 \"And you will seek Me and find Me, when you search Me with ALL your heart\". In Proverbs 8:17 He says, \"I love them that love me; and those that seek me early shall find me\". We have many seekers of GOD but very few diligent seekers.",
            "What has kept many of us from our encounters is lack of diligence. We study scriptures, pray, fast, give, serve but yet without diligence. We do these things once in a while hoping that one day we will encounter GOD. We do them to avoid the guilt of not doing them, but we have never stayed until we experience Him. Diligence is the missing factor.",
            "Before Moses encountered GOD, he was on the mountains for days of silence but he waited. Our father Abraham could stay in one place for an entire day just to see a dimension, the back of GOD. Men of old could travel long distances just to hear the voice of GOD. They would engage in rigorous activities to the end that they too will have an encounter."
        ],
        takeaway: "There are things that are for seekers, but others are for diligent seekers and glory is for the latter. In Hebrews it is written GOD is a rewarder of them that DILIGENTLY seek Him. Encounters are rewards of diligent seekers. With the laziness in our generation that only seeks GOD at the peripheral times when we are taking breaks from our pleasures, encounters that confer to men glory will still be far.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "68",
        date: "2026-07-17",
        displayDate: "July 17, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 68",
        paragraphs: [
            "One of the skills that JUST men have mastered is Walking by Faith and Not by Sight. They move as led by the Spirit not merely by their intellect. There are times that they make decisions that intellectually deem foolish but in the end they prove worthwhile. It is men of this kind that walk in glory.",
            "It takes faith to believe in GOD whom we cannot see and many people have this faith. By faith we also believe that the earth and the galaxies were framed by the Word of GOD. By faith we believe that GOD became incarnate, dwelt amongst men, died for mankind and resurrected. By faith we receive salvation and we believe that when we repent our sins are forgiven and iniquities purged.",
            "If we have faith for all these greater things, how come we lack faith for smaller things? Why do we want it to make sense that the barren can be with children? Why does it amaze us that the blind see and the lame walk? Why does it seem an high thing that GOD can make one a king out of the dunghill and a prince out of the ashes?",
            "Lack of faith limits GOD from manifesting Himself through a man. He wants to make you a billionaire but when He tells you to start a business, you begin asking where buyers will come from. Healer, GOD wants you to heal someone but you're saying it doesn't make sense that laying hands alone can change things. You want it to make carnal sense and that is why you cannot walk in glory."
        ],
        takeaway: "There are people that you'll share your vision with and they will kill it with philosophy. Tell them God sent you and they'll tell you, let's reason like educated people. You'll tell them God spoke with you, they'll say, let's be factual. Infact when you talk of spiritual truths they will now say, \"let's be realistic\". Bro, who said faith is unreal? This has left many without capacity to walk in glory.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "67",
        date: "2026-07-15",
        displayDate: "July 15, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 67",
        paragraphs: [
            "In the letter to the Hebrews, sixth verse of  chapter eleven, it is written, <em>\"But without faith it is impossible to please Him(GOD): for He that cometh to GOD must believe that He is, a rewarder of them that diligently seek Him\"</em>. GOD clothes His seekers with glory as a reward of their seeking Him in Faith. Without Faith we cannot please GOD, and without pleasing GOD we cannot manifest His glory.",
            "It is the glory of GOD to conceal a matter and the glory of kings to search it out. GOD works in mysterious ways and so, many men have taken it upon themselves to try and understand GOD. Studies are done, exegesis of every kind just so that to make it simpler to understand GOD. As good and commendable as it is to search out the things of GOD, many in a bid to fit Him in their understanding have spiralled into error.",
            "In our days, PHILOSOPHY has become one of the major destroyers of Faith. We have many commentaries trying to explain why and how GOD did some of the things He did. We have preachers that have left the scriptures to preach philosophical findings just so as to appear deep. Meanwhile it is written concerning the simplicity of the gospel.",
            "They will tell us that when the bible talks about raising the dead and healing the sick, it is referring to spiritually dead and spiritually sick. Infact there are those that say some miracles in the bible didn't happen but that they were just parables. They want to exclude the aspect of faith from the operations of believers. Unfortunately, many have been swayed.",
            "How come our grandparents had no commentaries and concordances yet they walked in such great power? All they had was the Bible and they believed that all written therein was true. See how they presented GOD in their generations. How come we have all these books, and philosophical explanations but our Christianity at best ends at talking?"
        ],
        takeaway: "If our philosophical studies intend to replace faith with logic, then we might never experience God's glory in our days.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "66",
        date: "2026-07-14",
        displayDate: "July 14, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 66",
        paragraphs: [
            "The men that are numbered among the cloud of witnesses are men that believed in the supernatural and ended up walking in the supernatural. What set them apart in their generations were the dimensions of GOD they were privileged to manifest. Brethren, if we don't believe in the supernatural, then it is pointless to even talk of Glory.",
            "The Patriarch Abraham in old age still believed GOD when he was promised a son and when he was hundred years old, the son came. The prophet Moses could rescue an entire nation from captivity without an army. All he had was the presence of GOD. Holy men like Daniel could shut the mouths of lions and wrought righteousness in civilizations that were deep in corruption.",
            "The life and ministry of our LORD Jesus Christ were full of incidences that defied logic. How could water become wine just by the word? How could five loaves and two fish feed five thousand souls and have remains? How could He call the decaying dead and they rose to life? These are things science cannot explain. Logically they're impossibilities."
        ],
        takeaway: "If we say that the LORD Jesus is our LORD and we don't believe in the supernatural, then we are liars. How can one believe in the LORD Jesus whose life was full of miracles and refuse to believe in miracles? If all you can believe in is what you can logically decipher, then you have no business pursuing Glory. When glory comes, the supernatural in inevitable because glory is supernatural.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "65",
        date: "2026-07-10",
        displayDate: "July 10, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 65",
        paragraphs: [
            "There is a need for believers to come to the understanding that there is more than meets the eye. There are mysteries that the mind of man can never decode regardless of their level of education. No wonder it is recorded in the Holy Bible that our <em>GOD is able to do exceedingly abundantly beyond that which we can ask or even think.</em>",
            "Do you understand the implication of the verse above? There are things you have vocabulary to call them, those you can ASK and there are others captured within your finite mind which you can THINK. But GOD says He is able to DO beyond measure that which you have no vocabulary to ASK and your finite mind has no capacity to THINK.",
            "Friends, there's much more than your understanding can fathom. This is a basic understanding that we need to have for us to dare dream of manifesting GOD'S glory.",
            "There are many believers who don't even believe in speaking in unknown tongues simply because they don't have it's interpretation. They don't believe there is a language that cannot be articulated from this side of the divide but that in the realm yonder GOD understands and some which are the tongues of angels, angels do understand but not man in his finite mind."
        ],
        takeaway: "If we cannot believe that there's a language beyond this realm that when spoken defies logic, how can we manifest GOD'S glory in greater matters such as commanding the sun to stand like Joshua? It is for this matter that God's Apostle wrote, <em>\"Spiritual things cannot be carnally discerned\"</em>, in other words, the natural mind has it's limit.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "64",
        date: "2026-07-09",
        displayDate: "July 9, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 64",
        paragraphs: [
            "The Glory of GOD is a supernatural substance which represents the manifest presence, power and perfection of GOD which is beyond natural rudiments. When the glory of GOD manifests in the earth realm, it transcends human understanding. One of the hindrances of walking in glory therefore becomes LOGIC.",
            "Most of us cannot believe something unless it is appealing to our logic. If it is beyond our reasoning then we dismiss it. If our minds lack capacity to bear it then we treat it as either an impossibility or a fallacy. We forget that we are walking with GOD whose thoughts are higher than the thoughts of men and His ways higher than the ways of a man.",
            "The essence of manifesting GOD'S glory is because every natural intervention has failed. If we want our natural minds to decipher and completely understand what is supernatural then we effectively limit the expressions of glory."
        ],
        takeaway: "How can we comprehend what was born by an infinite mind with our finite minds? If all we want to see is what our minds can understand and what can be rationally explained then we subsequently disqualify ourselves from manifesting GOD'S glory in these latter days because glory is supernatural.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "63",
        date: "2026-07-07",
        displayDate: "July 7, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 63",
        paragraphs: [
            "To some believers GOD is just a means to an end. What determines the length of their prayers is the length of their prayer list which is full of what they desire GOD to do for them and to give them. If you get a chance to hear some people's prayers you'll know it's nothing relational but everything transactional.",
            "Look at how loud we shout, \"I RECEIVE\" when the man of GOD is releasing prophetic declarations. The shouts suddenly disappears when the man of GOD says \"Let's thank GOD\" or \"Pray for forgiveness\". The shouts will only increase again when the prayer is against enemies.",
            "Someone can sweat one hour praying for the death of an enemy but cannot thank GOD for ten minutes. We cannot even intercede for the lost the very souls God wants us to bring into His Kingdom. If the end of our prayer doesn't benefit us then we see no need of prayer. When you hear a man saying, \"prayer doesn't work\", it's because he tried using it to achieve selfish ambitions and couldn't receive anything.",
            "The poor are in our midst and they are likewise the children of GOD. When they are in need, we don't have money to help but the moment the man of GOD reads the scripture, \"give and it shall be given unto you, a double measure, pressed down...\", then immediately givers emerge because there's a promise that they will receive back more."
        ],
        takeaway: "The motivation has always been wrong and it is why carriers of glory are very few. GOD won't entrust His anointing to selfish people who will not use His entrustment on His people. One thing we should be purged from inorder to walk in the glory appointed for the latter days is OUR MOTIVES.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "62",
        date: "2026-07-04",
        displayDate: "July 4, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 62",
        paragraphs: [
            "Replaying the sermons of the LORD which He delivered when He walked the earth we get to learn a lot. The sermons that He preached both to the general public and when He was alone with His disciples. They were all centered on the KINGDOM of GOD and not self aggrandizement.",
            "When we look at the huge following He commanded we might be tempted to think He was speaking enticing and attractive words but when we get closer then we realize how hard the things He taught were to a carnal man.",
            "Today we tell people that they will accrue stuff for themselves when they come to Christ meanwhile Christ Himself once told a man, \"sell everything, give to the poor and follow me.\" So you see the church full of prayerful men and you may think carriers of glory have emerged, meanwhile they are hoping they will get what they were told Jesus will give them if they come. No wonder once they get spouses, jobs, promotions or cars they leave church.",
            "The sermons of the LORD Jesus were about denial and death to self. Infact one of the comfortable teachings was when he said, \"Come unto me all ye who are heavy laden and I'll give you rest...\", unfortunately for users of GOD, He didn't stop at that He said, \"take my yoke upon you, for my yoke is easy and my burden is light\". Where did we get the gospel that is all about us and that the only role of GOD is to make us comfortable?"
        ],
        takeaway: "What motivates most of us in our Christian walk is neither love for GOD nor desire to see His Kingdom come, yes, it is what we expect to get from Him. Will we carry glory with such motives?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "61",
        date: "2026-07-03",
        displayDate: "July 3, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 61",
        paragraphs: [
            "Many times we are forced to look at the pattern the early Church left us and often we see that there has been gradual deviation from authentic Christianity. There is something they understood that drove them that most of us have not. Unlike our generation, the MOTIVATION for their service was pure.",
            "The LORD Jesus was not materially affluent when He walked on earth, yet his disciples left their jobs to follow him. They were hated, scourged and even killed for the gospel and yet the continued professing their faith in GOD. What was motivating them?",
            "Look at the Apostle Paul. He was a pharisee, a highly esteemed title many craved in his generation. He was very educated in matters law. In his epistle to the Philippians he says that he counted all these things as dung for the excellence of the knowledge of Christ. It is said about these men, that they hazarded their lives for the gospel. What was their motivation?",
            "They lost houses, families, other properties and even their freedom. When they witnessed their brothers slaughtered, the more vocal they became. In pains and in deaths, what motivated them to keep serving? Today because of offense someone can leave God's work forever. What motivated our fathers that we have not found in our generation?",
            "When the LORD called them there was no promise for wealth, fame and names, neither did He promise to solve their primary problems. They were not seduced into following Christ. Infact one of the promises the LORD gave them was, \"You'll be hated of ALL men for my name's sake,\" yet they still followed. What motivated them?"
        ],
        takeaway: "Friends, could it be that the hand of GOD in our generation seems shorter because He has seen the vanity of our motives? Could it be our zeal is just a veil behind which lies selfish ambitions? Oh, GOD sees the hearts and knows our thoughts. Maybe it is why the Glory of the latter house seems far from us.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "60",
        date: "2026-07-01",
        displayDate: "July 1, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 60",
        paragraphs: [
            "The men of old walked in such unmatched dimensions of glory because their ambition was solely to see Christ Jesus glorified. What has limited most of us in our generation is WRONG MOTIVES. We have many ambitions that are majorly centered on self.",
            "Let us pause and ask for a moment; If the LORD anoints you, If GOD makes you popular today, if He makes you the richest man on earth, if He gives you the gifts or miracles, healings, prophesying and so on, what does He (GOD) stand to gain? Friend, that thing you so desperately require from GOD, are you certain the motive is to make Him known? Hmm, right! The echoes in your spirit are right.",
            "If GOD tells you today that He will make you rich tomorrow but the riches should be used as He directs and that you shouldn't live flamboyantly, will you still pray for riches? If He anoints you with the healing gift and says you shouldn't post the healings online, will you still pray for it? If He anoints you and says you should base your ministry in those dark villages where convoys and protocols are not possible, would you still desire the anointing? Oh, MOTIVES!"
        ],
        takeaway: "Friend, we are of those that our lips are full of, \"All Glory belongs to you LORD\", and yet we feel bitter and discouraged when we are not praised by men. Yes, we want to glorify God but as long as we too can share in the glory. The motives are wrong, how can GOD entrust us with His tokens of glory?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "59",
        date: "2026-06-29",
        displayDate: "June 29, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 59",
        paragraphs: [
            "To culminate on the matter of COMPARISON, we look at a biblical incident by our LORD Jesus Christ. This incident will help us see God's perspective as regards this subject.",
            "<em>Mark.11.12 - And on the morrow, when they were come from Bethany, he(JESUS ) was hungry: 13 - And seeing a fig tree afar off having leaves, he came, if haply he might find any thing thereon: and when he came to it, he found nothing but leaves; for the <strong>TIME</strong> of figs was not yet. 14 - And Jesus <strong>answered</strong> and said unto it, No man eat fruit of thee hereafter for ever. And his disciples heard it.</em>",
            "The LORD was hungry, there were many fig trees but there was one with leaves so He came to pick some figs from it, meanwhile it was not season for figs. He didn't find fruits and so he cursed the tree and it dried up. Now, was the LORD unfair to the tree? Why curse the tree of the time for figs have not come? Why then did the LORD expect figs from this particular tree and not the others?",
            "Yes, time for figs had not come but the creater knew that the time for this <em>PARTICULAR</em> fig tree had come. Unlike other fig trees it had all signs of productivity, it had leaves, and all it needed to synthesize fruits but it was waiting like the rest of the figs for the <em>time</em>. Oh, tragedy of COMPARISON.",
            "It is how heaven has been waiting for the manifestation of most of us, but we are comparing ourselves with our brothers. We are waiting for when the masses will move for us to move too. It is GOD your Creator that knows your times, not your friends. Don't you see the burdens in your heart? The dreams and visions you're having every night, enough sign that it's time to move but you're comparing yourself with people with no burdens."
        ],
        takeaway: "Before you compare yourself with anyone, know that all you know about someone is what is publicly seen. Meanwhile, what made them appear like this publicly are secret engagements you might never see nor know. Learn from people but compare yourself with none. To walk in glory, embrace your peculiarities.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "58",
        date: "2026-06-27",
        displayDate: "June 27, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 58",
        paragraphs: [
            "In the journey of DESTINY it is very crucial to walk with GOD. It is such blessedness to hear the Holy Spirit concerning the minutest of steps we take. This will save us from chasing after the wind. It is written, the <em>labour of a fool wearies him</em> so if we compare ourselves with one another our labours will weary us and sadly the title \"fool\" will fit our case.",
            "Have you heard some brethren who always refer to other people when asked why they are doing what they are doing? Ask Bro why he's not yet born again and he will tell you because pastor A got saved at forty and he is not yet there. Ask the sister why she's dressed scantly and she will say even a certain preacher dresses like that.",
            "Look at a young man without understanding double dating then when asked he runs to the bible to say, \"Oh even David a man after God's heart had an extra marital affair\", oh, so you compare yourself with David? How many lions and bears have you killed? Show us the Goliath you slew that saved your entire city? Show us the psalms you received from Zion that can cast out devils. So you have none but you are comparing yourself with King David.",
            "Womanizing and comparing yourself with Solomon and you forget he was also the richest and the wisest man of his time which you are not even close. See someone drinking down their destiny and then quotes Apostle Paul's Epistle to Timothy to justify their deeds. How come you're not a chaste youth like Timothy, you're not growing churches like him, but the only thing you want to use for comparison is, \"a little wine for your stomach\"."
        ],
        takeaway: "Comparison is vague and a destructive strategy that keeps men without glory that GOD would have them carry. In the next episode, we will put conclusion to this matter.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "57",
        date: "2026-06-26",
        displayDate: "June 26, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 57",
        paragraphs: [
            "Many are discouraged and frustrated because of COMPARISON. Sadly, some have sunk into depression and even drastically, some have ended their lives because of this very issue. \"Look at your mates\", they say. Oh really?",
            "\"Your mates are already ministering on bigger platforms, your mates have cars, see your mates have married, your mates are abroad, your mates have houses and businesses...\", Hey, wait! Who is my mate? What scale do men use to determine who our mates are? Is it age, or maybe race? Perhaps gender, or social status? \"Who is my \"mate\" and who made them my \"mate\"?",
            "If it is about age, then some of my age \"mates\" are in prison. If it is about tribe then some of my \"mates\" are dead. If it's about gender, then some of my \"mates\" are in hospital. If we should be where our \"mates\" are then some of us by now would be in paradise. If we should be doing what our \"mates\" are doing then some of us would be somewhere stealing. THERE'S NO MATE IN DESTINY. Comparison has led to forfeiture of many glorious destinies.",
            "Friend, let no man subject you to useless comparisons as long as YOU ARE IN THE WILL OF GOD. Your brother may be financially well off now but you are not him, let GOD lead you to your destiny. Don't stop your consecrations to chase money to be like your brother, no, he is not your mate."
        ],
        takeaway: "I know your friend has a great ministry going already yet you began seeking God together in campus. Your own ministry is still hidden, no invites, no one knows you. Don't change your message to feel accepted, no sir, let GOD work on you, your friend is not your mate. Do not abandon your glory trying to compare yourself with another person.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "56",
        date: "2026-06-25",
        displayDate: "June 25, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 56",
        paragraphs: [
            "The Bible clearly gives us various scenarios from which we can draw the conclusion that COMPARISON is a poor strategy when pursuing destiny fulfilment.",
            "The Israelites did many evil things on their exodus from Egypt yet GOD didn't execute judgement immediately until it was obvious they won't change. Moses the prophet of GOD walked perfectly before GOD and just one incidence of disobedience disqualified him from entering the promised land. If Moses compared himself with fellow Israelites, he was a champion but according to the expectation of GOD concerning him, he fell short.",
            "Both Zecharias and Mary encountered the angel Gabriel. Zecharias was advanced in age that biologically he couldn't sire a child and Mary was a virgin meaning naturally she couldn't have a child. Both received a message that they will have children.",
            "Both asked, \"how will these things be?\" While Mary got an explanation, Zecharias was made dumb. One question, yet while one was regarded quest for understanding, the other was viewed as a display of unbelief. If Zecharias compare himself with Mary, he will realize he missed it.",
            "About timing, while Moses began His work at eighty, Joseph began his at thirty and Josiah became king at eight. If Joseph compares himself with Moses, he will die before ascending his throne. If Josiah waits to be like Joseph, he will be replaced and may never have his name etched on the chronicles of the kings of Israel. This is to say, even as regards age, no one is your comparison."
        ],
        takeaway: "Who is your comparison sir? Who is your standard? If you keep comparing yourself with your brothers, we might meet in glory in the age to come but might never carry glory in this time. Comparison is a poison... (to be continued)",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "55",
        date: "2026-06-24",
        displayDate: "June 24, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 55",
        paragraphs: [
            "The sister of COMPETITION is <em>COMPARISON</em> and they both work hand in hand to ensure men cannot manifest God's glory on earth. <em>COMPARISON</em> is whereby we use our brethren as the yardstick of our performance. It is when our walk with GOD is no longer regulated by the Holy Spirit but by our fellows.",
            "The true pattern that every man should look upon is Christ Jesus. He is the most perfect man that ever walked the earth and so the degree of our conformance should not be measured against each other rather with the standards He set. It is recorded; <em>Hebrews.12.2 <strong>Let us fix our eyes on Jesus</strong>, the author and perfecter of our faith, who for the joy set before him endured the cross, scorning its shame, and sat down at the right hand of the throne of God.</em>(NIV)",
            "If we want to manifest God's glory, we have to behold, gaze upon, fix our eyes on GOD and not on our fellows. Consider this analogy; \"a class sits an exam and performs poorly, then you come first even though you too failed\", do you know you might be tempted to feel successful because you are comparing yourself with the classmates yet what the teacher expected is that you'd match the marking scheme.",
            "That is what many of us do. When we look at people living in many sins we feel holy that for us the only sin we are committing is masturbation. We walk like saints because we are not like that brother who is doing drugs, womanizing and fraud. The sins we should repent of we take them lightly because we are \"better\" compared to others. Bro, your standard is GOD.",
            "Have we so soon forgotten the scriptures that says, \"Be ye Holy as your heavenly Father is Holy\"? Why then are you comparing yourself with your pastor. Someone is confronted for their misconduct and instead of repenting their response is, \"if you knew what other pastors are doing out here, hmm\".. sis, your standard is LORD Jesus."
        ],
        takeaway: "Let us continue this discourse in the next episode.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "54",
        date: "2026-06-23",
        displayDate: "June 23, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 54",
        paragraphs: [
            "There is another plague stopping men from manifesting God's glory in these last days called COMPETITION. Our commitment to God's work is now dependent on how committed another brother is. It is not the case of iron sharpening iron, rather men that should compliment trying to outdo each other.",
            "We have forgotten that we were knitted in the wombs of our mothers differently. That the way we were fashioned is unique and that our callings are different. People with two different callings are now  competing so that one will not seem to be inferior to the other.",
            "Today we compete to see who is a champion when it comes to long prayers. Why is the pastor planning for another conference? Oh, it's because the neighboring church too had one last month. Evangelism to win souls is so that we too will have members like that other church. Just competition, no love for GOD. Glory is for witnesses, lovers of GOD not competitors.",
            "We have been to meetings where the weight of the tongues spoken is dependent on who is listening. Everyone wants to outdo their neighbor and it's why after much sweating we walk out with our lusts and malice.",
            "Even members in church know that today it's about competition. Pastors have fans just like celebrities and so once in a while we see online people attacking each other because of their men of GOD. We do a lot of things in the name of GOD yet we are just competing."
        ],
        takeaway: "The glory of the fish is in the waters, woe betides it if it decides to race with the rabbit on ground. Yes it might wave it's tail vigorously, everyone will see it busy but at the end it will fail in shame. We can only carry glory in the areas GOD sent us. If we don't overcome the temptation of competition, maybe the next generation will manifest this glory.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "53",
        date: "2026-06-22",
        displayDate: "June 22, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 53",
        paragraphs: [
            "The men and women that walked in great measures of glory in their days all have a story that led them to such glorious destinies. There were many Christians like them who went to church too but only them emerged as luminaries. Why didn't their fellows manifest like they did? There is a culprit called <em>INDECISIVENESS</em> which stops men from stepping into their glorious destinies.",
            "Indecisiveness is being hesitant when it comes to take destiny changing decisions. For Moses to walk in glory he mastered waiting on GOD. He could tarry on the mountains for long until GOD reveals Himself. He waited more than it was ordinary.",
            "John the Baptist, before he was called a burning and shining light, he decided to hide himself from civilization. He knew that to change a society, you must never be mentored by it. For Esther to append her signature on the annals of eternity, she decided to do what no one dared to do in her time and today her name still echoes through the world.",
            "The Apostles we know and those we have read about, the Prophets, the Kings and men of repute, all got to a point in their lives when they made a decision that made them carry glory. They decided to pray, fast, give, consecrate, study more than it was ordinary. It is from these decisions that their horns grew in the areas where they dispensed Glory.",
            "Today most of us are doing everything averagely. We have promptings by the Holy Ghost of the things we need to do but we have not decided to make that step. Some of us know that if we can only pray more, fast often, read rigorously, give generously then we will become a wonder. Unfortunately, we have not made up our minds to do these things, we're still indecisive."
        ],
        takeaway: "The glory we are supposed to exude sometimes is hanging on the question, \"When will you start\", yes, most of us are only a decision away from our Manifestation.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "52",
        date: "2026-06-21",
        displayDate: "June 21, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 52",
        paragraphs: [
            "A very close ally to Distraction is PROCRASTINATION. This refers to delaying to take action or postponing it for later. It is when we know what we ought to do and have the ability to do it, yet not do it hoping to do it for a later time.",
            "One thing our GOD is meticulous about is TIME. TIME is the resource that every man that comes into the earth has in common, GOD has generously given it to all. It is recorded in the Holy Scriptures that TIME and CHANCE happens to THEM ALL.",
            "What man was created to fulfil is called PURPOSE. The space within which that purpose is to be fulfilled is called TIME and specific points in time where one can make a leap in their purpose is called CHANCE. GOD has generously given every man enough time to fulfil their purposes and KAIROS moments (Chances) when their purposes should count.",
            "Unfortunately most of us abuse time and chance. When chance comes for us to make a mark we postpone it for a later date. When GOD releases marching orders, we don't refuse but our response always has been, \"I will go...\" but have never really gone. We have wasted time, we have missed chances just because of procrastination.",
            "Remember, we can only manifest God's glory in the line of our purposes. If we miss the chances to carry glory in time, when we are old we will know that we really missed. There are many chances that came where the world would have heard a paradigm shifting sermon from your lips but you said you'll preach next year."
        ],
        takeaway: "The song you'd have sang four years ago through whose reverberations healing would befall nations you're still saying you'll sing next year. You know what to do but there's a false hope that you have time in the future when you will do it. Oh, our age will pass and you'll discover you kept postponing your glory until you could no longer carry it.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "51",
        date: "2026-06-20",
        displayDate: "June 20, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 51",
        paragraphs: [
            "Men of old who walked in greater dimensions of glory had one common trait _ PERSISTENCE. They waited on GOD desperately even when it seemed unto men as though they were wasting. There convictions that GOD would manifest through them were too strong than what visible circumstances could challenge.",
            "Look at the prophet Elijah. The land had experienced drought for over three years and this season he spoke that it was going to rain. He spoke when there was no sign at all. The skies were still blue, the sun was still viciously scorching but he bent his knees before GOD.",
            "He prayed and there was no sign, so he prayed a second time. Nothing shifted and he went for a third time. There was no sign so he continued on his knees until the seventh time when GOD sent a sign. This is persistence. He was convicted that GOD would come, that GOD would reveal himself and so he didn't mind the number of times he needed to go back to pray.",
            "This is just one of the many examples in the scriptures. They could not give up because they were persuaded that He whom they had believed was able to also do that which He had promised. Moses could wait on the mountains for days until the presence of GOD envelopes Him.",
            "Today we lack persistence. Many promising men have given up because they prayed six times for rain and there was no sign in the skies that it would come. Many rolled up their kneelers, closed their Bibles and left because they thought what they believed was a lie. We have given up on our prophesies because it seemed to be taking too long. Oh! We forfeited Glory."
        ],
        takeaway: "Friend, is there any functionary in God's kingdom that didn't press their way into what they eventually manifested in their generation? Was anything born outside of travails and tarrying? If we keep giving up, we keep refusing to carry glory.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "50",
        date: "2026-06-18",
        displayDate: "June 18, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 50",
        paragraphs: [
            "In previous episodes we have to a huge extend unveiled how Distractions have limited us from walking in the glory appointed for these latter days. And relatable to this is the weariness that comes with waiting. Haste is a character many people are yet to conquer. In other words, patience is a fruit of the Holy Spirit many are yet to produce.",
            "Every man wants to experience progress in life and so there is some form of discomfort that comes when one feels he or she is stuck in one place. Someone starts doing something today and feels like a failure because he has not achieved what someone that began ten years ago has. After two years of trying the person will likely stop and try something else.",
            "There is a certain monotony that comes when we walk with God. There are some disciplines that GOD will require us to keep daily if we will be able to be effectual in our ordinations.",
            "There are seasons that the prayer discipline looks like a waste of time because nothing will be happening. The fasting, the giving will almost look like they are not doing anything at all and so many are wearied and stop doing these things.",
            "The glory of God is a weight and when it rests, the feeble cannot bear it. In the place of waiting where it seems as though nothing is happening, God is normally building our muscles. Sometimes the longer it takes to be prepared, the weightier our ordinations. Unfortunately, most of us get wearied and we stop not knowing we are actually giving up glory."
        ],
        takeaway: "Man is hasty, GOD is not. The glory of God will not come hastily and so if we want to carry this glory, one of the sacrifices we have to make is the sacrifice of waiting on GOD. The scarcity of carriers of glory is evidence of scarcity of waiters of GOD.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "49",
        date: "2026-05-29",
        displayDate: "May 29, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 49",
        paragraphs: [
            "In our pursuit of GOD, His Kingdom should always remain the priority. When we begin to be drawn to other things besides God's kingdom then we have fallen into the trap of distraction. There are days when ministry as good as it is becomes a distraction.",
            "Scan through some of our sermons, yes we are preachers but we don't have a specific message that our lives communicate. We change messages based on what seems trendy and acceptable at the time. No wonder our generations don't take us seriously anymore, we are distracted.",
            "We now believe that doing a certain religious activity consistently is what true service to GOD is. We pray a lot but never wait to hear from GOD and we do that consistently. Ask the prayer warrior in your church what GOD is saying and you'll realize he has no word from the LORD. His prayer has become a distraction to himself.",
            "There is another committed to giving but never prays. When the Holy Spirit summons him to the place of prayer, he cannot respond yet he keeps giving. It's possible to do many ministerial activities yet not love the LORD. This can be seen by how difficult it is for most of us to leave the stage for a moment just to attend to the altar."
        ],
        takeaway: "If we love ministry more than God, ministry has become a distraction and that's why many of us do a lot and yet there's no glory visible in all our labours. Infact we get too obsessed with activities that sometimes we move manually without the Holy Spirit. Can we manifest glory this way?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "48",
        date: "2026-05-28",
        displayDate: "May 28, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 48",
        paragraphs: [
            "Purposeless relationships are nothing more of distractions. When GOD said \"it is not good for man to be alone\", He made for him a Helper. We cannot talk about Helper except help is needed and we cannot talk about help unless there's work being done. It means a man without work (purpose) can be alone and it will be good.",
            "When people come into your life and neither you nor them is helping the other achieve their GOD given purpose, then that kind of relationship is only but a distraction. According to the first chapter of Psalms we see an emphasis on associations. The chapter reveals to us that there's a company which when a man decides to keep, he automatically becomes ineligible to God's blessings.",
            "In this episode we focus on a certain misused form of relationship in our generation. Young people are under unnecessary pressure to have boyfriends and girlfriends even at the time they have no idea what their purpose on earth is. People just want to atleast be in a relationship even if direction is lacking. And many people have lost capacity to carry God's glory because of these relationships. They are distracted.",
            "Yes, these relationships opened doors of compromise and holy men became defiled. Now the girlfriend and boyfriend is a god calling for the attention of the person that should be manifesting GOD in the end days. A person who is not thinking of marriage is thinking of relationship, why give opportunity to the devil?"
        ],
        takeaway: "O valiant man, you can have a relationship and that alone can distract you from seeing the LORD. GOD by His mercy can even occasion a breakup but a distracted man will quickly find another relationship of the same nature. We cannot manifest God's glory in these latter days if we continue living this way.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "47",
        date: "2026-05-27",
        displayDate: "May 27, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 47",
        paragraphs: [
            "It is iron that sharpens iron. Iron in the midst of wood will undoubtedly be blunt. It is bad company that ruins good morals. There is what a man can never become as long as he is in the wrong company. And as we already established in the previous episode, some companies only serve as agents of distraction.",
            "You can sit under a very powerful sermon and just as you are convicted, a friend comes and begins to tell you how the preacher was inaccurate in his delivery. They'll make the preaching light and of none effect that you'll no longer be able to partake of the transformation that it was supposed to come with.",
            "Examine the topics they always bring up whenever you meet. Their talk is often corrupt and cannot edify in any way. While you strive to lead a  consecrated life, they will come with stories that will make the consecrations you need to keep for your manifestation seem impossible. Before you know it, you'll be in the valley of compromise. They only came to distract.",
            "There is also a category of men who disguise themselves as servants of GOD when in reality they are not. Their sermons are often centered on self. How that everything about Christianity is supposed to be of advantage to a mundane existence. Preachings that don't focus on your becoming what GOD intended for you but instead on what you can get in time even if it doesn't benefit the kingdom of GOD in any way. This too is a distraction from a life of glory."
        ],
        takeaway: "Men can be agents of distraction. Men can distract you from leading a glorious life.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "46",
        date: "2026-05-26",
        displayDate: "May 26, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 46",
        paragraphs: [
            "Distractions can come through the line of our social lives. Man is a social being and so there's always a need to associate with others. Infact, GOD designed it in such a way that man will be interdependent not an island to themselves. No single man is all powerful, all sufficient in that he doesn't need others. Every man is adorned with a particular ability that serves to compliment others.",
            "As great and needful as associations are, some are never meant to be. In the guise of friendship, many people come to distract others from purpose fulfilment. Friends have great influence on us and many times we turn out to be just like them.",
            "It is worth to note that not every person that draws close to you means well. Others don't even come to you because they like you, but they come for a specific assignment. Just like GOD can send men to you as destiny helpers, the enemy too can deploy men to act as distractors in your life.",
            "You were praying well until a certain friend came along and began to tell you how prayer is not the only thing. You were consecrated until a certain friend came. You feared GOD, you loved Him with every bit of you until a certain friend came. You were a devoted believer, gazing your eyes on the Great King of Glory until a certain friend came and began to draw your attention elsewhere. See, men can be a distraction."
        ],
        takeaway: "Some of us appointed as men of valour in these last days have been reduced just by men who sneaked subtly into our circles. Until we let go some associations, carrying God's glory will be difficult.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "45",
        date: "2026-05-25",
        displayDate: "May 25, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 45",
        paragraphs: [
            "Throughout the scriptures we see that men that GOD used were separated men. The first call of every kingdom functionary is a call to separation. If there's no clear cut between the lifestyle of someone who claims to be a believer and an unbeliever, it simply means the demand for separation was not met.",
            "It is in the place of separation that men are trained in the ways of GOD. Their capacity is stretched, they are equipped with what they need for ministry and they eventually receive marching orders to bring the will of GOD on earth. A man that has violated separation has missed out on everything that glory carriers are meant to be adorned with.",
            "The church that is not separated cannot manifest GOD to the world. Is it not true that in our localities we have many churches and yet gross darkness characterizes the residents of those places? It's an irony that the more denominations we have, the more corruption thrives.",
            "The Words of Apostle Paul keeps echoing even in our days, <em>\" ...If thou, being a Jew, livest after the manner of Gentiles, and not as do the Jews, why compellest thou the Gentiles to live as do the Jews?\"</em> Have you realized it's only Christians who want to be worldly to win the worldly? You never see the worldly doing Christianity to win Christians into the world."
        ],
        takeaway: "Except the church embraces her ancient culture of Holiness, Prayer, Truth, Purity, Love, Fasting, Consecrations, Repentance and walking in the fear of GOD, then the hope that we can bear God's glory will never be arrived at. Every worldly culture remains incompatible with the statutes of the kingdom of God.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "44",
        date: "2026-05-24",
        displayDate: "May 24, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 44",
        paragraphs: [
            "The church has always been a place where men could go cold and return enveloped with fire. People could step into the sanctuary stained by the world and leave purged, cleansed and purified by the Word. It has been like a clinic, where people enter with diverse infirmities and get out having been made whole.",
            "There has always been a distinction between the church and the world. It was obvious to tell someone that has been to the sanctuary and him that has not. Infact it was almost always true that someone who has been to the church has encountered with GOD.",
            "Culture transfers has made these realities to begin to change. Today, darkness and light can mingle and the church has unfortunately become the arena where this unheard of cohabitation transpires. The cultures our fathers bequeathed us are slowly vanishing, yes, they sound outdated.",
            "We don't dance under the inspiration of the Holy Spirit like David anymore but it's what we see worldly celebrities do that we import to the Holy altar. We don't sing what is resounding in Zion but what is trending online. The church by day is becoming like the world. A worldly man can now sit in church from morning till e evening and even leave more worldly."
        ],
        takeaway: "This is what happens when cultures are transfered. The church, an ancient theatre where carriers of glory were trained has now been reduced to a place of comfort for even enemies of the cross. We cannot manifest God's glory like this.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "43",
        date: "2026-05-23",
        displayDate: "May 23, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 43",
        paragraphs: [
            "Cultures that are born from antichrist ambitions are littered all over the social media space. Many men that were dispatched as valiant men from heaven came on earth and fell for the seductions of these uncomely cultures. They tend to draw men far away from the ways of GOD.",
            "The truth is that there's a way of life that GOD has designed for His children to live. There is a culture that is native to Kingdom functionaries and it is as they embrace it that they can manifest the glory of GOD. Every time they turn their back from their culture to adopt these antichrist cultures they lose capacity to fulfil their ordinations.",
            "In the days of our fathers, chastity was common among the youth. It was not something to be amazed that believers were sexually pure. Today our movies tell us that it is normal for unmarried people to live together and keep defiling the marriage bed. Infact believers are shocked that two people are in a relationship and are not engaging in sexual acts. People that should carry God's glory think it is impossible to be pure and Holy.",
            "Should we talk about clothing? Should we talk about modesty? When did putting on clothes that properly cover our bodies become primitive? How did \"my dress my choice\" become an excuse for walking naked? Men could not dress like women neither women like men, but today it's not an issue. Daughters are not afraid of having their fathers see their cleavages and laps. It's culture transfer, and it's getting worse by day."
        ],
        takeaway: "The army that should save the world is now being mentored by the world. The people that should be undoing the works of darkness are now barricades, defending the very works. How did we get here? Cultures were transfered and truly, if you love the world and the things thereof, the love of the Father cannot be in you, talk less of being entrusted with His glory.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "42",
        date: "2026-05-22",
        displayDate: "May 22, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 42",
        paragraphs: [
            "We continue exposing Distractions as one of the major reasons why the latter glory seems to be unachievable by the church in these latter days. We have seen that the media space which has numerous benefits has also been a tool of distraction and under media we have looked at entertainment. On this episode, still under media we look at another destructive distractor.",
            "The world has become a global village and so we get to learn different cultures and embrace the diversity. However, the devil too has stationed his functionaries to advance an anti-Christ culture. Campaigns are done to promote these cultures that are against Christ in the name of sensitizing a generation to appreciate diversity.",
            "You see \"Sodom and Gomorrah before the  fire\", they're online seeking validation for their homosexuality and sexual perversion. Infact they use scriptures that rebuke that behavior to try and prove that it is acceptable. It is a culture and they even have a flag to represent their \"nationality\". Many people who were appointed to carry glory have been deceived and have become reprobate because of wrong culture adoption.",
            "You find women online whose own responsibility from morning till evening is to mentor younger women to refuse submitting to men. They advocate for how equal a woman is to a man and how that women don't need men at all. This is anti-Christ because it goes against the scriptures. Unfortunately it is Esthers that should carry glory and save a generation that are being deceived to go the way of Varshti."
        ],
        takeaway: "What distraction does is to take ones attention from something and draws it to something else. In this case, it removes the eyes of believers from the culture of Godliness that preaches Christ and they focus on the advertisements of the anti-Christ. This distraction automatically disqualifies them from being carriers of God's glory.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "41",
        date: "2026-05-21",
        displayDate: "May 21, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 41",
        paragraphs: [
            "On this episode we conclude the discussion of entertainment as one of the major ways distractions prosper. Waiting on GOD is a practice the ancient ones understood and adopted. A generation that does not know how to wait on GOD is a weak generation.",
            "It is captured in the prophet Isaiah that even the strongest of men called the youth are bound to faint. He continues to say that the only remedy to fainting is waiting on GOD. It is when men wait on GOD that their strength is renewed. How can we fight with spirits when we run and fall weary, walk and faint?",
            "Our adversaries are not flesh and blood, meaning, they are not terrestrial but celestial. That is why according to the prophet Isaiah, it is those that wait upon GOD that He gives them wings and they soar as an eagle. They run and cannot be wearied, o, they walk and cannot faint. When you see such men, the glory of GOD sits on them.",
            "Entertainment distracts men insomuch so that waiting on GOD looks like an impossibility. We wait for long matches to end even if no team will score but we can't stand on our watches to hear what the LORD will say. It means we are moving in our strength and that is why many Christians are fainting."
        ],
        takeaway: "No solid convictions. No depth in the things of GOD. They can take things from GOD but cannot stand to contend for our faith in GOD. That is why we now mingle with corruption because we have fainted. Brethren, the glory of God is a weight meaning it takes strength to carry it. Can a weak generation dare to manifest God's glory?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "40",
        date: "2026-05-20",
        displayDate: "May 20, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 40",
        paragraphs: [
            "The systems of the world are now pumping billions of dollars into the realm of entertainment. People are paid for having many views and likes online irregardless of what they are posting. Someone's comedy can be to play in the mud, dress in rags but check the likes in their thousands. Inside those likes, are the people GOD is banking on to manifest Him in these last days.",
            "They are paid based on how many souls they managed to help waste several hours of their day. It may sound as fairy tales or another theory but sacred Whispers discerns that this is nothing less of well calculated agenda. We now eagerly wait for when the next post will drop meanwhile it's been five years and another instruction concerning our purpose from heaven has not dropped.",
            "These entertainments don't just come alone. They are inspired from the theaters where destinies are diminished and ordinations are destroyed. Look at comedies where a man clothes as a woman. The first time it happened, there was a debate as many detested it, look now it's no longer an issue.",
            "In the comedies, they will make sure they have used the name of our LORD Jesus in the guise of making us believe they are for us. But scanning deeply you'll see mockery of Holy things at display. Before we know it, the name of the LORD has been commonized. But you see, most of us still believe it is mere entertainment to cause us to laugh."
        ],
        takeaway: "We are not only losing time but virtue is slowly being drained from us. The goal is that at the end we will not only have lost our devotion with GOD but that also we will have intercoursed with corruption too much to even believe holiness is achievable. We cannot carry glory this way.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "39",
        date: "2026-05-19",
        displayDate: "May 19, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 39",
        paragraphs: [
            "Brethren, satan is not angry that you are happy, as long as you are not happy in the LORD. Your laughter causes no alarm to the kingdom of darkness as long as your laughter has not been caused by the presence of GOD. Many versions of entertainment keep us laughing as we keep wasting away our time on earth.",
            "If we look from the prophetic lenses then we can agree that a lot of what we call entertaining content is what scriptures call locusts and cankerworms whose diet is time. They feed on years. You can laugh from morning till evening listening to comical skits, meanwhile your priesthood that day remained unattended to.",
            "Our generation is unproductive even at our jobs. An employee can delay offering services to a client just because he was trying to finish up a comedy reel on his phone. The actual goal was never to make you laugh but rather to make you laugh into extinction.",
            "Oh, it is in old age when the rust on your spiritual weapons will be covered in rust and memories of your youth flash before your mind that you will know entertainment was only interested to take you away from purpose.",
            "It is when your eyes grow deem, your hair grey and with slowly abating strength that the echoes of your eternal ordination will be heard in the hollowness of your unfulfilled purpose."
        ],
        takeaway: "Many will try to figure out the meaning of life, they will take inventory of the proceeds of what used to entertain them and they will see that behind that masquerade of pleasure was an ugly face of the devourer stopping men from really becoming men of purpose and hence manifestors of God's glory in their generation.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "38",
        date: "2026-05-18",
        displayDate: "May 18, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 38",
        paragraphs: [
            "Distractions on the media space also come in a fancy name \"entertainment\". These are not really erotic in nature, they seem harmless. Most of us innocently believe the goal of entertainment is to get us to laugh. Meanwhile the truth is, it is a scramble for our time.",
            "There are people that have determined within themselves never to sin against GOD. The devil has tried various shades of temptations to cause them to falter but has not succeeded. But remember he is not a foolish enemy, no, he's always been subtle. When you discern him in his form, he decides to come as an angel of light.",
            "He knows you will not fornicate, so he tells you a little pornography is not bad. Sometimes he acts like he cares for you. \"Don't you see you are hungry? Why suffer when you can turn stone into bread?\" It is the same with MOST, not ALL of what we call entertainment.",
            "Get to think of the comedy skits you have watched over time and ask, \"what was the point?\" Friend, do you really believe the realms are only interested in making you to laugh? See, sin separates men from GOD and if you cannot commit an obvious sin you will be presented with what doesn't look like sin at all."
        ],
        takeaway: "You can separate yourself from GOD by devoting your time to something else. Someone reading through these lines is already burning with passion towards a certain comedy skit. She can miss food to watch her favorite comedian but cannot fast to stay with GOD. We cannot carry glory this way.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "37",
        date: "2026-05-17",
        displayDate: "May 17, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 37",
        paragraphs: [
            "The easiest way to disqualify oneself from manifesting the glory of God is getting entangled with iniquity. One of the credentials of a man that carries the presence of GOD is purity. There are things littered across the social media space that makes users of it vulnerable to corruption.",
            "Everyday we interact with things that leave us contaminated in our thoughts. Meanwhile as days go by many jobs and daily activities are shifted to the online space. In a few years time it will be impossible to do any activity without access to the internet. Meaning the platform that has become a major source of distraction is not about to be done away with any time.",
            "Soon, putting away the phone and staying off social media will not be a remedy because we'll need them to even perform our daily duties. Meaning, the fear of stumbling on erotic content will still remain. The eyes and ears are gates to the soul, and therefore one can be demonized just by interacting with such content. Lust may wear a man as a cloak from what he got himself watching.",
            "Friends, perhaps one is thinking that this will be an excuse in the courts of heaven. Unfortunately, it won't be. GOD says there's no temptation unto man that is not common unto all men. With every temptation GOD provides an escape route. Meaning, we can be active on the social media space and still carry God's glory. When there's gross darkness GOD expects us to shine brighter and brighter."
        ],
        takeaway: "Yes, there's already challenge in the media space. However, this is not an excuse for us not to lead a glorious life. We will find remedies as we continue exploring these things.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "36",
        date: "2026-05-16",
        displayDate: "May 16, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 36",
        paragraphs: [
            "The streets are now on our handsets. We no longer have to be physically present in a location to see or know what's going on there. We do window shopping from the comfort of our living rooms and also make purchases without moving. Indeed through the media space has made the world a global village.",
            "Unfortunately for believers, their adversary the devil has subtly infiltrated the space. Just like shops for products are online, brothels too are online. Harlotry is more online than it is even on ground. It is almost impossible to navigate through the internet and not see a photo that will immediately ignite lustful suggestions to you.",
            "Nudity is now a mode of advertisement for products that have nothing to do with it. There are websites that have been dedicated solely for sexual content. Statistics reveal that they are the most visited websites in the world. See, Jezebel is no longer in those rooms at outskirts of your city, no, she is right in your hand now, only a few clicks away. Woe!",
            "From time immemorial, the spirit of whoredom has been a destroyer of anointings, a sucker of men's glory, a killer of prophets. Now that spirit is all over the social media space and most of us have already bombarded with it. Many men who would carry the glory of God in these end times are in the dungeons of Jezebel, and they got there just through their phones."
        ],
        takeaway: "This is our undoing, this is the warfare our fathers didn't have to fight but it is here with us. It takes holiness to carry glory, if we won't conquer this evil spirit, then perhaps our generation will not be able to carry the glory in these latter days.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "35",
        date: "2026-05-15",
        displayDate: "May 15, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 35",
        paragraphs: [
            "To serve GOD, to work for Him requires one to be in perpetual fellowship with Him. The person needs to be talking to GOD and hearing back what GOD will say. The glory of God is in doing what He instructs us to do. Distractions won't allow a healthy fellowship to exist between GOD and His sons.",
            "Social media came as a good platform where the world can interconnect. Businesses can thrive there because markets and customers from different regions are just a tap away. It's simple now  to make friends and healthy relationships just online. It has become so simple to get knowledge on any subject because they are all online.",
            "With all these advantages, there are accompanying disadvantages. As regards this generation, social media has been more disadvantageous to many. It would have been better if the phones and laptops never got to the hands of some people. Many men of glory are now captives of social media addiction.",
            "Entertainment has now become sweeter than the Holy presence of GOD. We can stay hours on a movie that is adding nothing to us, and yet let a whole day pass without prayer. How many memes we read per day and end up sleeping without reading a verse of the Bible. We can scroll reels upon reels just laughing and yet not turn the pages of the ancient scrolls that contain God's Word."
        ],
        takeaway: "We are more addicted to social media and it is easy to rehabilitate a drug addict than a social media addict. Is this how we will manifest God's glory? No way, at best we will keep recounting what happened in the days of our fathers.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "34",
        date: "2026-05-14",
        displayDate: "May 14, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 34",
        paragraphs: [
            "We are still on the course to expose the culprits behind our inability to manifest the glory of God to the actual measure appointed for the last days. In this episode we expose yet another impediment.",
            "<strong>6. DISTRACTIONS</strong>",
            "By definition, to distract means <em>drawing someone's attention to a different object or in different directions at the same time. It is preventing someone from concentrating on something.</em> This is a major undoing of this generation.",
            "It takes beholding the glory of God to be transformed into His image from glory to glory. To behold means to gaze or look at something or someone attentively. This means to behold GOD means to fix our gaze on Him always. Distractions won't allow one to gaze on GOD.",
            "The world is full of noise and many things are demanding the attention of man per time. It is rare to find a young person focused on just one thing. We want to be everywhere at the same time. Today it's normal to see someone using the phone in church to watch comedy. A person can leave a sermon to attend to an unnecessary call. While prayer is going on you can see two people whispering to each other."
        ],
        takeaway: "Friends, we are very distracted and that is why we cannot be candidates of the glory appointed for these latter days.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "33",
        date: "2026-05-13",
        displayDate: "May 13, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 33",
        paragraphs: [
            "Besides societal pressure, there's also peer pressure of which many are victims. It happens when we want to be what we are not because our peers are. We want to have what we cannot afford because our friends have. It is a silent competition that is very loud in the hearts of many people.",
            "Just like the physical body has many parts and each part has it's own peculiar capacity, so is the body of Christ whose member we are. We have been designed for unique assignments upon the face of the earth and no two people have the exact assignment as the other. The assignments must differ either in location, timing, delivery or in any other criterion.",
            "If the hand envies the eye and tries to behave like the eye, there will be crisis. If the hands want to run like the legs then, the fastest they can run shall still be the slowest the legs can. People are under pressure to pioneer denominations because their friends did.",
            "We change our style of ministry to look like what we have seen others do. We want to record success other ministers are recording when we haven't done as much as they. In this age of social media, we no longer post sermons that convict men, but content that entertain many.",
            "Pressure for fame, pressure for name, pressure for money and in the end we lose that authenticity of our calling. We lose that thing that makes us unique. Our glory is only found within the confines of our ordinations. We cannot express the glory of GOD if we are led by envy and jealousy for our brothers."
        ],
        takeaway: "Trying to shine in another man's assignment is as good as the stars trying to shine in the day when the sun is up. The many things we are doing in the attempt to appear like others only amount to cares of this life and hence we remain far from expressing that glory appointed for the latter days.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "32",
        date: "2026-05-12",
        displayDate: "May 12, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 32",
        paragraphs: [
            "Besides genuine labour, another thing that contributes to cares of this life is UNDUE SOCIETAL PRESSURE. Different societies have different standards for certain things for their people. They have a culture that they hope everyone will subscribe to. They have certain figures they refer to that left marks in their generations.",
            "The society wants everyone to follow a certain pattern of life. Go to school, graduate, get a job, marry, have kids and let them repeat the cycle. So any time they see a man emerge who doesn't seem to subscribe to this pattern, they'll summon him for scrutiny. The question normally is, \"why are you not like the rest?\"",
            "So a brother that God has sent to contend with darkness in a certain village is put under pressure to move to the city to look for greener pastures because that's what all his elders did.",
            "A sister who genuinely loves GOD is under pressure to marry anyone that comes because the society is reminding her that her biological clock is ticking. People are under pressure to become what the society thinks they should be rather than what God has prepared them for.",
            "Some families with ungodly ancestral covenants are also pressuring their descendants to partake of those diabolic heritages in the name of, \"this is our tradition\". This is how many carriers of glory have been diminished just in the quest to please their societies. Many appointees of greatness have been subjugated by these pressures and thus could no longer count among the valiant men of God's end time armies."
        ],
        takeaway: "Men that will carry the glory of God in the latter days are they that will be ready to be outcasts in their own societies, aliens to their own kindred and strangers in their own lands just to propagate the will of GOD.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "31",
        date: "2026-05-11",
        displayDate: "May 11, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 31",
        paragraphs: [
            "There are verses in the Holy writ that corroborates our already established understanding of ministry. Let us discuss some of them.",
            "<em>Luke.18.1 And he spake a parable unto them to this end, that men ought always to pray, and not to faint;</em>(KJV)<br><em>1Thessalonians.5.17 Pray without ceasing.</em>(KJV)<br>Prayer is ministry and the scriptures tell us to pray <em>always without ceasing</em>. If man is called to pray always then he is called to minister always.",
            "<em>Joshua.1.8 This book of the law shall not depart out of thy mouth; but thou shalt meditate therein day and night, that thou mayest observe to do according to all that is written therein: for then thou shalt make thy way prosperous, and then thou shalt have good success.</em>(KJV)<br>If you are meditating on the word of GOD day and night, then it means there's no breaking. You're constantly in ministry.",
            "What about your devotion? See what the scriptures say; <em>\"Leviticus.6.12 The fire on the altar must be kept burning; it must not go out. Every morning the priest is to add firewood and arrange the burnt offering on the fire and burn the fat of the fellowship offerings on it.\"</em> (NIV) How can you keep the fire burning and ensuring it doesn't go out? You must be attending to the altar always.",
            "What about preaching and winning souls? What is the recommendation in the scriptures? <em>\"2Timothy.4.2 Preach the Word; be prepared in season and out of season; correct, rebuke and encourage--with great patience and careful instruction.\"</em> (NIV) So even preaching is to be done always.",
            "With the above scriptural backings we can see there's no such thing as part time ministry. Lukewarmness is a sign a man has subscribed to part time ministry. Men that tap into the realm of glory know how to marry every aspects of their lives with their spiritual lives.",
            "Their office can be an altar, their seat in parliament can be a pulpit where righteousness is heralded, those class rooms can be enlightening chambers. They never separate their spiritual lives with their jobs, marriage or other relationships."
        ],
        takeaway: "As long as we continue embracing the concept of part time ministry, we will continue being part time Christians, using cares of life as a \"harmless\" excuse and of course this common anomaly that the glory of the former house surpasses that of the latter will persist.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "30",
        date: "2026-05-10",
        displayDate: "May 10, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 30",
        paragraphs: [
            "There are many dimensions of GOD that He grants men to manifest in different dispensations and seasons. These are the dimensions of God's glory and He entrusts only to men that have been with Him. The extend of GOD a man can manifest per time is directly proportional to the amount of time they have spent with Him.",
            "When the disciples of the LORD Jesus manifested, even though they had no education, men gave witness that they had been with the LORD. In other words, you cannot be with GOD and be common.  Therefore, the concept of part time ministry can only be embraced by those that have no aim of walking in the glory of the latter days.",
            "There are things GOD gives to His children such as bread. They cannot carry as much glory because their aim is often to only get what they want but not to stay with the Father. He gives to sons anointings for ministry which is a higher glory. Fathers stay more and they carry mantles not just anointings. But there are those that stick with GOD more than these, they are called FRIENDS of GOD. To these ones, He gives His SECRETS."
        ],
        takeaway: "The glory of a child is lesser than that of a son which is lesser than that of a father which is lesser than that of a friend. In these end times, men that shall carry the greater glory are those that have become friends of GOD. Their preoccupation is to stay with GOD, just to fellowship with Him. These cannot be men encumbered by the cares of this life.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "29",
        date: "2026-05-09",
        displayDate: "May 9, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 29",
        paragraphs: [
            "The definition of MINISTRY has been misunderstood by many. Christians tend to believe that people in the fivefold ministry gifts; the Apostles, Prophets, Pastors, Evangelists and Teachers, are the only people in ministry. It is not so friends. Anyone serving GOD in any area they have been called are in ministry. Being in ministry is not just serving under a church denomination.",
            "Ministry can be done in governmental quotas, entertainment platforms, educational institutions, family set ups, business premises as well as social media platforms. No wonder the preacher in the ninth chapter of Ecclesiastes verse ten says, <em>\"Whatever your hand finds to do, do it with your might; for there is no work or device or knowledge or wisdom in the grave where you are going\"</em>",
            "That admonition is to tell you whatever you are doing is ministry. You will fail once you begin to assume there's a place to practice ministry and there's a place to hide it. Let's consider what the Apostle Paul says;",
            "<em>\"Ephesians.6.5 - Servants, be obedient to them that are your masters according to the flesh, with fear and trembling, in singleness of your heart, as unto Christ; 6 - Not with eyeservice, as menpleasers; but as the servants of Christ, doing the will of God from the heart 7 - With good will doing service, as to the Lord, and not to men: 8 - Knowing that whatsoever good thing any man doeth, the same shall he receive of the Lord, whether he be bond or free.\"</em>",
            "Read again friend. That as an employee you should serve your masters as unto Christ. You should do your job whether teaching or treating or accounting as a servant of Christ. Then the reward is not monthly salary, there is a reward from GOD for you serving faithfully in your employment. Wow, so if you pray fervently in church but perform poorly at your job, you have failed in ministry."
        ],
        takeaway: "This is the mystery of Full time ministry, and we aim ait decapitating the enemy called cares of this life so that we can handle the glory appointed for the latter days.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "28",
        date: "2026-05-08",
        displayDate: "May 8, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 28",
        paragraphs: [
            "Ministry is derived from the greek word \"<em>diakonia</em>\" which means service of the gospel by deeds and by words performed by Christians in response to the need of people which is rooted in and modelled on Christ's service and teachings. In simpler terms, ministry is serving GOD and His people by expressing the LORD Jesus Christ.",
            "Having established that definition, what then is FULL TIME MINISTRY? And is there anything as PART TIME MINISTRY? For ages we have believed that full time ministry refers to a servant of GOD who is on the pulpit everyday preaching and that part time are those that do other things and preach only on Sundays and other church events, It's not supposed to be so.",
            "This mindset of part time ministry has made many to be two faced. They put off Christ when they are at their jobs and put Him back on when in Church. It is an error! Every man is called into full time ministry. There's no point, no time nor place in your life when you're excused from serving God. Wherever you are, whatever you do, you have to be expressing Christ.",
            "When you are not speaking, your deeds should reflect Jesus. Daniel was in government and daily his devotion to GOD remained unwavering. Joseph feared the LORD and made Him proud even when he attended to his duties in Portipha's house. David longed for the courts of GOD while He was yet in the palace, a king. Yes, they were in full time ministry."
        ],
        takeaway: "You cannot be practicing part time ministry and expect to even replicate what those who practiced full time ministry did. Men of glory Reverence GOD in office as much as they do on the altar. Let not the cares of life deceive you to have different personalities in the different set ups.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "27",
        date: "2026-05-07",
        displayDate: "May 7, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 27",
        paragraphs: [
            "The first goal of the cares of life is to make a man believe he has two different lives to live at the same time. Many now believe there is spirituality that should only be expressed within the confines of the church building on Sundays then from Monday, a Godless life of carnality is adopted. It's very normal to see believers with very different personalities on two different days. She weeps on Sunday during worship and makes others weep through her gossip on Wednesday.",
            "This is what the scriptures tell us, \"<em>Ecclesiastes.12.13 Let us hear the conclusion of the whole matter: Fear God, and keep his commandments: <strong>for this is the whole duty of man</strong>.</em>\" So if a day passed by and you did not express fear for GOD, and did not keep His commandments, according to heaven, that day you absconded from duty.",
            "Cares of life makes you believe you are permitted to be ungodly as long as you are in the \"secular\" space and the assume Godliness when you approach the church building. Believers who have fallen for this deception can never carry the glory of God in these latter days. Brethren serving God is the WHOLE duty of man, and if that is the case then everyone is called to FULL TIME MINISTRY.",
            "The Sacred Whispers will unveil the concept of full time ministry in subsequent episodes, however for the purpose of this discourse, it is important to inform this generation that Sunday and Saturday alone cannot make a man a carrier of God's glory. If you are Holy in church and unholy down the street, then you fit well the description of who a hypocrite is."
        ],
        takeaway: "The cares of life is that veil satan hides behind to manipulate people believe in a double life which can never lead to an impactful existence.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "26",
        date: "2026-05-06",
        displayDate: "May 6, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 26",
        paragraphs: [
            "The devil has used the cares of life to convince the world that spending time with GOD is wastage of time. Anything you do that is not about money is considered an expression of laziness. When an individual devotes an hour daily to pray, another to study the bible, it is his kindred that will criticize him for what they'll call fanaticism.",
            "It's normal to hear things like, \"stop praying and work. Prayers will not feed you.\" Others will say, \"she goes to church consistently because she has nothing to do\". Now staying in the presence of GOD is looked at as a crime and unproductivity.",
            "But so that you'll know it's the agenda of the devil, the same people criticizing you for praying for two hours are okay with you if you watch a movie for seven hours. They call you lazy because you go to church often, but if you stop going to church and begin gossipping with friends for eight hours every Sunday in the name of \"hanging out\", all of a sudden the criticism of laziness disappears. It is the devil hiding behind cares if this life.",
            "Sacred whispers knows the place of working with our hands, but work is never meant to replace devotion. Apostle Paul was a tent maker yet he lived in prayer. You that says prayer is laziness, how come you cannot pray for thirty minutes? You think studying the Bible is laziness, yet you can't read a chapter without dozing off. Spiritually you are the one who is truly lazy. Yes, you fell to the cards of that ancient deceiver."
        ],
        takeaway: "Many people that should be walking in glory have been trapped by the fear of being called lazy and unproductive. If you think fishing fish is labour and fishing men is waste, then you're a true captive of the cares of life. Walking in the glory of the latter days cannot be one of the things such a fellow should expect.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "25",
        date: "2026-05-05",
        displayDate: "May 5, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 25",
        paragraphs: [
            "There are many destinies captured by the cares of this world. We have seen many people that began serving GOD zealously when they were in school. Looking at them could only give an idea of how valiant men they would be in a few years. They did things that seemed too greater than their age.",
            "They left legacies in highschool and gave satan blows in campus. It was easy to say \"these are men that will manifest the glory of God in the latter days.\" Unfortunately an unexplained silence comes after school. Questions begin to arise, \"where did that young man of GOD go? where did that powerful sister go?\" If you see them you won't believe what has become of them. Cares of this world has silenced many voices.",
            "Listen to their stories and they will tell you, \"those days we used to pray, fast, preach, cast out devils, win souls\", then ask them \"what about these days?\" They didn't backslide, no they didn't deliberately. Responsibilities began calling, societal expectations started bombarding them.",
            "Before, when they woke up they prayed for long but today they run out to catch a bus to work. When they return in the evening, sometimes they toiled without any proceeds while other days they were frustrated through the day. Slowly, their fellowship with GOD at night begins to wane. Days go without reading their bibles and that zeal they once had disappears.",
            "Inorder to meet their needs and of their dependants, there are fellowships they forego. Going to church becomes an option to many and that sensitivity to GOD becomes numb. Men of glory are men of the presence and cares of this world ensure that is never achieved in the lives of many."
        ],
        takeaway: "If we spent as much time with GOD as the fathers, former glory would be nothing compared to that of the latter days. What therefore?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "24",
        date: "2026-05-04",
        displayDate: "May 4, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 24",
        paragraphs: [
            "This far we have seen how that; willing and devoted teachers, teachable generation, sufficient and correct teachings are necessary for realization of latter glory. Additionally, maintaining healthy relationship with fathers who have tasted the former glory is a prerequisite for remarkable spiritual transitions. Another thing that limits us from experiencing the latter glory is;",
            "<strong>6. THE CARES OF LIFE</strong><br>The cares of life refer to the things that take up our time day by day. These are those things we do between the time we wake up and the time we slee. Any activity that demands our attention and time that is not concerned with being in the presence of GOD qualify to be termed as cares of life.",
            "They are not necessarily unproductive activities, but even though productive they place much demand on ones time that the time one can spend with GOD becomes limited.",
            "Brethren, our GOD is the King of glory. All glory belongs to Him and therefore if a man will taste the glory of GOD, being with GOD is not optional. It takes staying with GOD and beholding Him that we can carry His glory. \"<em>2Corinthians.3.18 But we all, with open face beholding as in a glass the glory of the Lord, are changed into the same image from glory to glory, even as by the Spirit of the Lord.</em>\" Cares of life makes it difficult to behold the glory of GOD perpetually and thus we cannot be changed.",
            "Referring to the scriptures you'll see that every man that walked in greater dimensions of the glory realm had a consistent testament of staying in the presence of GOD. Our patriarchs will tell us how they always stayed in the secret place and that gave birth to the great manifestations that were wrought through them."
        ],
        takeaway: "The goal of the cares of life is to ensure there are many other things displaying themselves that we cannot behold or focus on GOD. We cannot pay attention to Him and thus in the end, walking in glory becomes unattainable.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "23",
        date: "2026-05-03",
        displayDate: "May 3, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 23",
        paragraphs: [
            "Drawing from stories recorded across the scriptures we confirm that whenever sons disregard fathers their generation is always thrown into jeopardy. The journey of the spirit ought to be like a relay race, in that the former generation passes on the baton to the next instead of each generation starting over their race afresh.",
            "The Apostle says, \"I have laid the foundation, another has built on it, Christ Himself being the cornerstone.\" The only demand he requires is that those building on the foundation should be careful how they do so. When we disregard fathers, we abandon the foundations they have laid and often struggle to build others which may be faulty.",
            "Learn from Joshua, he honored Moses and it's why he inherited everything including the presence of GOD. There were many sons of the prophets but none of them regarded Elijah except Elisha and he inherited double portion of what was on Elijah. He walked in greater glory. These sons of the prophets disregarded Elisha and so when he was leaving the earth the mantle could not be given to any of them.",
            "There is a time when the young generation of Dathan, Abiram and Korah rebelled against the fathers. The earth opened up its mouth and swallowed them up. When the son of King Solomon disregarded the elders, the Kingdom which his father had built so gloriously was divided."
        ],
        takeaway: "Brethren, if we continue disrespecting the elders, they will have great things to give us, great wisdom to equip us and many secrets to share with us, but unfortunately we cannot receive. We will keep celebrating things which are just but a shadow of what we would actually walk in. If we will walk in greater glory, we should return to the place of honoring those who tasted the former glory.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "22",
        date: "2026-05-02",
        displayDate: "May 2, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 22",
        paragraphs: [
            "The other thing that inhibits the glory of the latter house is;",
            "<strong>5. CHASM BETWEEN THE FATHERS AND SONS.</strong><br>A chasm is a wide difference, a deep cleft or a break in continuity. When sons and fathers don't see eye to eye, the heritage may be lost. Throughout the scriptures we saw fathers releasing blessings on the sons before they left this realm. The passed down covenants and mantles and that is why the sons did better than them. It is honor that provoked fathers to release these valuable inheritances.",
            "Generations that despised the fathers never received any inheritance and they turned out to be the weakest and destructive generations. Today we don't honor fathers because we are more educated than them, we are more affluent and sometimes more fluent in speech. Because of the gifts of the Spirit on our lives, we believe we don't need fathers. So fathers have what to give but no one is willing nor worthy to receive.",
            "Friends, there's nothing new under the sun. The charisma and zeal we have now, our fathers had it decades ago. Now because their strength is abated they might not be physically agile again but let's not think they don't know what we know. Their experience alone walking with GOD is something we cannot undermine.",
            "Before you prayed in tongues for ten hours, there was Paul who prayed in tongues more than the entire church of Corinth. Before you could heal the sick, there are saints that invaded hospitals and left the beds empty. Before you got that teaching anointing, there are men that spoke so simply and multitudes repented."
        ],
        takeaway: "It hurts to see some in our generation who even debate that fathers don't exist, taking scriptures out of context. Don't you know that a fatherless generation is a bastardized generation according to the Epistle to Hebrews? How then can a bastard generation wield glory appointed for the sons?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "21",
        date: "2026-05-01",
        displayDate: "May 1, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 21",
        paragraphs: [
            "Let us learn of patriarchs and we will see that their understanding of glory was different from ours. A mighty apostle like Peter could travel miles just to preach to a single family. Philip could go by the spirit to expound scriptures to one man; the Ethiopian Eunuch. Apostle Paul could preach by his epistles from the prison and territories were won.",
            "Today we see glory from the lens of how many people we can gather but the fathers looked from the lens of how many men they could grow. No wonder the LORD Jesus stayed with the twelve and infact at one place someone wanted to follow him and he refused.",
            "They raised the dead when there were no cameras to capture. Today if we record a miracle and it's not captured we are offended. When men tried to exalt them, like Paul and Barnabas, they tore their garments and cried, \"we are men just like you\". Today, just because a brother can speak with tongues he's offended if you him brother instead of minister. That's not glory sir.",
            "What is trendy is not what glory is. We behold God's functionaries and as good as it is to emulate them, we crave wrong things. We want to dress like them thinking glory is in their dress code, yet we don't want to emulate their life if discipline. We want to speak like them thinking their style is what glory is, yet we reject their consecrations."
        ],
        takeaway: "Friends, if we are going to experience the rain of the latter glory then we must know what to emulate from those ahead of us. Not form, not appearance but substance.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "20",
        date: "2026-04-30",
        displayDate: "April 30, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 20",
        paragraphs: [
            "GOD is looking for Kingdom Minded men in whose direction He will cause everything that makes for a glorious life to gravitate. For long we have been concerned about \"the daily bread\" not discerning the \"true bread of life\". That is why our experience of glory has been limited to the mundane and not to the eternal. The other thing that inhibits the manifestation of the latter glory is;",
            "<strong>5. INAPPROPRIATE MODELLING</strong><br><em>Seek ye first the Kingdom of God and His righteousness and all other things shall be added unto you.</em> We quote this verse often but seldomly practice it. One of the ways the younger generation are taught is through watching. It's not only words that train a generation but also deeds.",
            "A man rarely becomes what he is told but likely becomes what he beholds. The preceding generations have displayed to this generation other things that GOD added to them but failed to display how they sought for the Kingdom of GOD and His righteousness. So the young generation is in desperate pursuit of the things that GOD only adds to seekers of His Kingdom.",
            "We think that when a man of GOD arrives with a convoy of posh cars and many protocol personnel is indicative of greater glory. This generation believes, piling up young people we call sons and daughters is glory. Young people who should be under mentorship are now mentors. But we won't blame this generation, it is what we saw from the predecessors.",
            "We saw the suits, we didn't see their secret scars. We saw the convoys we didn't see the sacrifices they made. We saw the congregations, we didn't see their earnest intercessions in the secret place. We saw them falling people under power, we didn't see their secret prayers and fasting. That is why we are copying what is not glory and can never bring glory."
        ],
        takeaway: "Until models emerge that will show us how to truly seek the kingdom of GOD and His righteousness, the former glory will always seem greater than the latter.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "19",
        date: "2026-04-29",
        displayDate: "April 29, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 19",
        paragraphs: [
            "We continue to unveil different kinds of wrong teachings that have been the reason for our inability to walk in the measure of glory appointed for our days. On this episode we expose wrong teachings that result from <em>\"Anti-kingdom mindset\"</em>.",
            "This is where the focus of our teachings shift from <em>\"thy kingdom come mandate\"</em> to <em>\"self aggrandizement\"</em>. Our goal on earth is to advance the Kingdom of God, until the kingdoms of the world have become the kingdom of our GOD and His Christ.",
            "Every time a man emerges whose own pursuit is the kingdom of GOD, GOD mobilizes every spiritual infrastructure needed to advance the course of that man's adventure. GOD moves mightily in the lives of men whose intention is to bring His kingdom and communicate His will. Only such men can taste glory.",
            "We have teachings today that advance the notion that the gospel has everything to do with our comfortability. The teachings make us believe that as we follow Christ, it should end in material gain to our advantage. Everything many people do today in the name of God is with intention that somehow it will accrue to their personal benefit.",
            "We pray a lot, not to see the kingdom of GOD come but so that GOD will give us what we desperately need for ourselves. When we give we are expecting GOD to multiply it and give us back much more. Look at the declarations we make during our services, almost ninety percent is to bring down our enemies and prosper ourselves. The focus is no longer the Kingdom but ourselves.",
            "Men that moved in glory were always concerned about how souls will be won, about how the sick will be whole, about how territories will come under the domain of light from darkness. Their prayers and supplications were earnest how GOD can turn a city upside down. They asked GOD for nations and GOD gave them."
        ],
        takeaway: "We are only concerned about ourselves and what can make us comfortable per time, no wonder the manifestations of God are scarce in our generation.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "18",
        date: "2026-04-28",
        displayDate: "April 28, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 18",
        paragraphs: [
            "As long as wrong teachings are prevalent in our churches today, then glory will be far from us. We saw that wrong teachings emanate from inability to exercise faith by some ministers. So they don't preach the truth of the gospel, rather they preach what validates their own inability to walk in glory.",
            "The other way wrong teachings are given birth to, is <em>the quest by ministers to please men</em>. Many servants of GOD have forgotten that it is written if we seek to please men then we cannot be servants of GOD.",
            "The world has already been plunged into gross darkness and this calls for emergence of light bearers, unfortunately, light bearers want to be accepted by the same victims of darkness.",
            "These are teachings that cannot convict men. Often they remove the cross from the picture. Infact it makes the victims of darkness more comfortable in darkness. The end of listening to such wrong teachings is that the flesh feels satisfied. The man of GOD doesn't want to \"hurt\" people by truth and so he only speaks what their itchy ears want to hear. We'll never see glory like this!",
            "In the days of the fathers, they spake and the Word of GOD as a double edged sword that it is pierced the hearts of men to repentance. Black was black, white was white and not grey. Preachers never sought to be politically correct, they just spoke for the LORD Jesus. They were hated, yet they raised men and women that walked in glory."
        ],
        takeaway: "Wrong teachings keep us comfortable in a level that we can never manifest GOD. They delude us to think we are okay when we are far from being okay. Oh how we yearn for the latter glory.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "17",
        date: "2026-04-27",
        displayDate: "April 27, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 17",
        paragraphs: [
            "In the previous episode we saw that functionaries that will walk in the glory appointed for the latter days will be those that would have been fed sufficiently with the word of GOD. They are people that would have been subjected to a balanced diet of the Word of GOD. However, as regards teachings there's still another barrier to walking in glory;",
            "<strong>4. INACCURATE TEACHINGS</strong><br>There are teachers who are not really teachers but deceivers. Some are not outrightly deceivers but being puffed up by their knowledge, they believe to be spreading light while in reality they are dispensing darkness. The Apostle says, \"be not many teachers because teachers will receive heavy judgement.\"",
            "No teaching at all is better than wrong teaching. Wrong teaching can keep a generation in captivity for ages, it can lead many astray and also limit people to a certain level of performance. The problem is that a benefactor of wrong doctrines can kill for it. This is a plague in our days that has kept our generation from manifesting the real glory.",
            "There are teachings that seek to achieve mental rationality and so they try to alleviate the realities of the supernatural. Just because a teacher has not performed any miracle, he teaches his congregation why miracles are some ancient concept not applicable in the modern world.",
            "We see people who say that when Jesus raised the dead, caused the lame to walk and blind to see, that those things were figurative and not actual happenings. We have teachers saying that those dead and sick people refered to spiritually dead and spiritually sick people and not physical."
        ],
        takeaway: "The result is that we raise Christians that believe real miracles ended in the days of the Bible. A wrong teaching that makes people that should be walking in the supernatural to despise and even oppose it. An apostle said \"<em>when a lie is taught for a long time, the truth begins to look like a lie</em>\". No wonder if one works a miracle in our days, he's likely to be labelled \"fake.\"",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "16",
        date: "2026-04-26",
        displayDate: "April 26, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 16",
        paragraphs: [
            "There is also a possibility of having committed teachers and willing students but still not realize the latter glory in its truest display. This brings us to the third barrier to realizing glory in this dispensation;",
            "<strong>3. INSUFFICIENT TEACHING.</strong>",
            "Where you find great teachers and teachable students yet there are no results, the problem is the kind of teaching being given. Look at a child who is always eating but he is growing thinner and thinner. This only points to the fact that the food is likely insufficient or imbalanced.",
            "Now when the predecessors train a generation and they major on the minors and minor on the majors, obviously the young generation will not display glory to the measure and more than they did.",
            "Some insist on one aspect of the gospel and so every Sunday, it's about prosperity, or grace, or prayer, or holiness and so Christians under that kind of tutelage only know about one thing and not the entire.",
            "Those taught holiness are not taught grace so they go about condemning those they should save. Those taught grace go around living in sin because they believe grace will abound. Those taught in prayer believe everything must be by prayer and so they violate other principles of life such as working with hands. Others only taught prosperity end up doing everything possible to be successful even at the cost of their lives.",
            "So we see Christians divided and never getting to the place where they can reflect GOD. No student passed their exams only being conversant with one subject when there are ten examinable. What happens is that after they have practiced what they have been taught for a while, they realize they cannot be like Christ in His fullness so some are frustrated and give up.",
            "What the teachers didn't tell you is that the glory they are exuding is not because they took advantage of grace to fall and rise. It is not that they lived all their lives praying day and night. It's not even that they were always researching how to be rich. But they prayed, fasted, studied, worked, showed others mercy, received grace and extended grace to others and they also applied kingdom principles."
        ],
        takeaway:"If we are taught insufficiently, the former glory will keep amazing us whereas our own was supposed to be greater.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "15",
        date: "2026-04-25",
        displayDate: "April 25, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 15",
        paragraphs: [
            "A man once said, \"it's only a fool that wants to learn from his own experience when there are many others from whose experience he can learn.\" The paths you're trying to tread friend, there are many who walked on it before you. The mandate of GOD on your life, there are many who had it before you came.",
            "The men of old know what limited them in that way. They know the huddles waiting, they understand the kind of battles you're likely to face. Where they fell and where they won, they can tell. By reason of their experience, they have intelligence that cannot be taught in schools. They have skills which when applied, victory is guaranteed. Unfortunately our generation doesn't want to learn.",
            "Everyday we wake up to scandals which would have been avoided only if we were humble enough to learn. Young ministers are caught in traps and others have their lives truncated only because we refused to learn from the elders those ancient rules of engagement. When we are overwhelmed in the battlefield, instead of going to the fathers to seek counsel, we make our defeat a doctrine. We make mistakes and call them our weaknesses just because we don't want to be taught.",
            "You are not the first anointed man, Samson too was. If you were willing to learn he would tell you, without character, anointing can be self destructive. You're not the first Christian with the governmental mantle, Daniel too was. If you were teachable, he would have told you that consecrations are what keeps a man incorruptible in a corrupt generation."
        ],
        takeaway:"Unfortunately, this generation knows everything. Someone who hasn't read the Bible wants to expound a verse. Another who doesn't have any relationship with GOD also says he has another perspective of the scripture. There's someone who doesn't have eternity in view but wants to share her point of view.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "14",
        date: "2026-04-24",
        displayDate: "April 24, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 14",
        paragraphs: [
            "There is a saying that is common in our days that the only person that wants you to do better than him is your father. This is true and it is why some of them are committed to teaching the sons. If the wish of the fathers to see the sons doing better comes true then automatically the latter glory will be greater than the former. There is another huddle though;",
            "<strong>2. UNTEACHABLE GENERATION</strong>",
            "It is also a fact that despite their scarcity teachers are willing to train the young generation. And perhaps there would be many committed teachers if we had teachable people. It's possible that many fathers decided to keep quiet because they tried mentoring people that rejected the mentorship.",
            "Joshua walked with Moses for years before he could lead Israel. Elisha was willing to sit with Elijah for long before he set out as a prophet. LORD Jesus called His disciples to be with Him for years and infact He asked them to still tarry after the training to receive empowerment before going out to witness. The generations were willing to be taught and that's why they could do more than their fathers.",
            "Today everyone believes he is enlightened. Some have confidence that they know GOD too much to even go to church. Oh, there is a dysfunction today that a boy will sit before a camera and lecture a father in faith publicly. It is no longer fathers correcting sons but sons correcting fathers. A father corrects a son and he goes to start his ministry because he is also called. Unteachable generation.",
            "We hear the fathers, how they sat with patriarchs ahead of them learning prayer. They were taught how to lead disciplined lives. They could spend their livelihood buying books to equip themselves. No wonder they walked in glory. In our generation everyone is quick to say, <strong>\"even me, I know GOD\"</strong>."
        ],
        takeaway:"Phrases like, <strong>\"Know God by yourself\"</strong>, have been misused to build pride and rebellion in men. They didn't know the phrase meant everyone should have personal relationship with GOD and they thought it meant no one should tell them anything. If this generation doesn't learn that fathers know more than we do, then forget about latter glory.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "13",
        date: "2026-04-23",
        displayDate: "April 23, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 13",
        paragraphs: [
            "We cannot overemphasize the importance of teachers if we are to taste of the latter glory. Digging new wells is great yet difficult and sometimes the deepest we can dig is what our predecessors dug. What teachers do is to expose us to already dug wells so that we can deepen them further.",
            "Oft-times in the scriptures we see that any generation that rose stronger was mentored by the former. When LORD Jesus said to His disciples they would do greater things than He did, it was on the premise that He had taught them for three years. Before Elisha could walk in double glory like Elijah, he had been trained for long. Should we talk about Joshua, or Timotheus the son of Apostle Paul.",
            "Without teachers, the latter glory which is supposed to be greater than the former will barely be realized. And if realized the best can be a replica of the former but the fathers can witness that what we are rejoicing about does not carry weight.",
            "There is a certain rhetoric today that, <strong>\"If this generation is this decayed, how more the coming generation ?\"</strong> How come we expect decadence in the latter times to increase and not holiness? Why can't we say, <strong>\"If we can pray, preach, heal like this now, how much more the coming generation?\"</strong> It's because we have already resigned from teaching them even before starting.",
            "And unfortunately, we have also conceded that the devil is ready to train them from a young age. That's why we are expecting that they will be worse than us. Fathers, have you forgotten that <strong>if you train your child in the ways of the LORD, he will not depart from it when old?</strong>"
        ],
        takeaway:"If you don't teach us how you entered that old glory we will only admire you but we cannot do much.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "12",
        date: "2026-04-22",
        displayDate: "April 22, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 12",
        paragraphs: [
            "Having seen such a vast contrast between the glory of the former house and that of the latter, we confirm that it is ironic. What the elders should be looking at and rejoice, they look at and weep. They are shocked when they look at what we term \"glory\" in our days. What happened? What is the undoing of the church in the 21st Century?",
            "<strong>1. Scarcity of Teachers</strong>",
            "The intention of GOD is that the previous generation will pass down His testaments to the following generation. One of the assignments of the fathers was to acquit sons with the statutes of GOD.",
            "When making a covenant with Abraham GOD said, <strong>\"Genesis.18.19 For I know him, that he will command (teach) his children and his household after him, and they shall keep the way of the LORD, to do justice and judgment; that the LORD may bring upon Abraham that which he hath spoken of him.\"(KJV)</strong> ",
            "The move of GOD was not supposed to end with the fathers rather they were supposed to bequeath their children after them. When teachers are missing, everyone will try to find out something new their own way. No wonder we have many versions of Christians today. Half baked Christians, speaking half truths and exaggerating limited results are all a sign that they were not taught.",
            "Going to the battlefield without being equipped is what we can compare to serving GOD without having been trained. Imagine doing an exam you never read for and you still scored some. Even though you might have performed poorly, the little you scored will make you rejoice. That's the case that the current church rejoices when they do that which is not even upto half of what the fathers did. It's because we are achieving that without teachers."
        ],
        takeaway:"If we must really walk in the glory appointed for the church of the end times, teachers must awake and equip men sufficiently.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "11",
        date: "2026-04-21",
        displayDate: "April 21, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 11",
        paragraphs: [
            "When the LORD Jesus was about to ascend He left us a decree to preach the gospel, winning souls and extending the frontiers of the Kingdom unto the uttermost parts of the world. The early church gave itself fully to this commission.",
            "They moved from city to city, village to village reaching men who had not received the gospel. Their own joy was that a certain city has received the gospel and that souls were won. In the Acts of the Apostles we see that when they gathered their discussions focused on the kind of exploits they witnessed in the lands they conquered with the gospel.",
            "There are men in ancient days who immigrated into nations that no one knew them. They left their stable homes and jobs just to deliver good news to the world that desperately needed it. They risked their lives and many died in those missionary fields, yet their blood gave rise to many witnesses.",
            "What had these men tasted that made them this determined? They were not compelled to spread the gospel, no, they did it with all joy even though they were stripped of everything they could derive happiness from. Truly they had seen and tasted the glory of God.",
            "In our days we rarely see missionaries invading unreached territories. Fifty churches can be situated in one place while there are territories still under the siege of darkness. Infact what we call soul winning is poaching souls from one denomination to another. It's no longer about depopulating hell and populating heaven rather it's having many members on our pews."
        ],
        takeaway:"This thing that our fathers saw, what compelled them to pay such hefty sacrifices, we need it again in our days. In the latter days it should be more, yes, we still believe the glory of the latter house is meant to be greater than the former.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "10",
        date: "2026-04-20",
        displayDate: "April 20, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 10",
        paragraphs: [
            "Studying the early church we can confidently say the cord of love bound them so strongly. If one of them was facing persecution, the rest could gather and pray until the heavens intervene. We see how that they sold their possessions to ensure everyone in their company was well supplied for.",
            "When Apostle Paul made his ministerial trips, churches like Macedonia made contributions to churches in other territories. Churches treated each other as brothers truly as it should be. Men like Gaius was so hospitable towards the apostles and other ministers of the gospel ensuring they lacked nothing in their journey. This was love!",
            "It is evident from the scriptures that we can only know GOD if we love each other. This means the more the glory of God the more love should be evident. In our generation there is love yet in it's scarcest but we claim to know GOD more than the previous generation. How did we find a way to know God while hatred and bitterness against each other is at its peak?",
            "We only love men in our denominations and look at the rest as candidates of hell. Infact within the very denominations, except the man of GOD says, \"Help\", one can remain starving, while ten are driving and everyone is indifferent.",
            "Even more unfortunate, while our brothers are persecuted all over the world, some of us join to support the persecutors. When they are falsely imprisoned, we join to bear false witness. Infact it's joy to some Christians when their fellow Christians fall. No love and if it's there then it's scarce."
        ],
        takeaway:"Is this the glory of the latter house?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "09",
        date: "2026-04-19",
        displayDate: "April 19, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 09",
        paragraphs: [
            "We continue to open the annals that have been related to us from the previous generations. <strong>We see days when light was light and darkness was darkness</strong>. The children of light were significantly different from those that subscribed to darkness. Being in light was something to be proud of among and beyond their companies.",
            "They were not careful to make their identity known, whether in church or in the market place, being always ready to emit light. They carried their bibles with all confidence and joy publicly. Having Christ Jesus in their normal conversations was never a thing to create an alarm. Their kingdom values and convictions could not be bent for any reason.",
            "We see in our generation that many feel ashamed carrying their Bibles publicly. We dread talking about Christ because men will call us fanatics. Brethren suppress their own convictions and values. They think it's shameful to be sexually pure, they think it's foolish to refuse bribe and engage in corrupt things. Those in light now want to mingle with a little darkness.",
            "When light in these latter days ought to be shining brighter, carriers of light are seeking affiliation with darkness. We want to blend and have a middle ground where light and darkness can possibly intermarry.",
            "Heaven expects that good will be so good and bad so bad as the end approaches. In the scriptures LORD Jesus symbolized the children of <strong>light as wheat</strong> and those of <strong>darkness as tares.</strong>"
        ],
        takeaway:"He said at the beginning they both look alike but when the harvest is near, the difference between them is too great, that you cannot harvest wheat and tares together. How come the harvest is near and the wheat still wants to look like the tares?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "08",
        date: "2026-04-18",
        displayDate: "April 18, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 08",
        paragraphs: [
            "Once again we jealously peep into the past perhaps we will know where we missed it. We observe what ran their lives day by day, what determined their decisions, what drove their conversations with each other and yes everything was centered on GOD.",
            "The fear of GOD was a badge the ancients wore proudly and everywhere they went people could distinguish them. They held evil with such disgust, yes, they hated evil. They were not afraid of being castigated by those who walked in darkness. Everything they did was after clearly examining the question \"will this please GOD?\"",
            "The women of their age didn't dress scantly because they were old fashioned, no, they just wanted to please GOD. Their men rejected corrupt alliances, not because they were primitive but because they didn't want to sin against their GOD. They were so conscious of GOD, that men like Joseph would be insensitive to their need for freedom. He chose pleasing GOD over mundane advantages.",
            "Is it so today? A sister says, \"her dress her choice\", and bro also supports saying, \"live for yourself\". Even in our prayers, it is about us and not GOD. We speak and do things without having GOD in the picture. We mingle with evil to be accepted by those in darkness, we want to belong so let's do as they do."
        ],
        takeaway: "The fear of GOD in many has long waned and vanished. We wonder why we scarcely see the move of GOD in our days. O we admire the former glory but we earnestly yearn the latter.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "07",
        date: "2026-04-17",
        displayDate: "April 17, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 07",
        paragraphs: [
            "\"Christ Jesus is LORD\", was not a lightly spoken phrase. The people that said it, meant it. It was not only on their lips, their lives were a proof. When a man proclaimed the name of the LORD, it was from sincerity and so even the world knew that they were men to be held in high regard.",
            "Reverence to GOD was their lifestyle. They couldn't name the name of the LORD in iniquity. They held the Word of GOD so highly, yes, it was the constitution not only of the church but of the individuals. If you invited them to conversations that would profane the name of GOD they wouldn't join. Jesus was truly their LORD.",
            "We call Him Lord Lord and yet never do what He calls us to do. There's no reverence for GOD anymore. We claim to serve Him yet we are still intact in our iniquities. We can comfortably sin and mount the pulpit without remorse and repentance. We can chat in church, lie in testimonies, even cheat while naming the name of the LORD. Indeed, today Jesus to many is LORD only on our lips.",
            "Now we see why when our fathers had so much audacity to confront darkness. They couldn't cohabit with it. The world knew that if they present a certain offer to a Christian He wouldn't take. The fear for GOD was authentic.",
            "Today even the preacher can conveniently shake hands with evil and still hold the Bible. The fireful brother in church is just another flirt in the market place. Unfortunately the world has known it."
        ],
        takeaway: "So when we tell them we are born again, they laugh to scorn. Nevertheless, we know the Word of GOD is true. The glory of the latter days will be greater than the former, we will not envy the former glory forever. The days are at hand.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "06",
        date: "2026-04-16",
        displayDate: "April 16, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 06",
        paragraphs: [
            "Beyond zeal we remember that purest passion for the presence of GOD. If what our fathers tell us is true then there was once a passion, a longing, a truest hunger for communion with GOD. To them the experience of king David was their reality, which says, \"I was glad when I was told, let us go to the house of the LORD\".",
            "Going to the house of the LORD was something many were looking forward to. Not because they were going to be preaching, neither because they will be on the pulpit. There was a joy that filled the ambience of the entire sanctuary, so those on the pews and on the pulpit likewise enjoyed this atmosphere.",
            "Very early, children new what a joy it was to assemble with brethren. Oh, it was a big deal going to the church and so they'll start preparing what clothe to put on, they'll put their bibles and notebooks in order just waiting for when they will go to the house of the LORD again. ",
            "And they were never in a hurry to leave. The LORD Jesus when a child was still in the temple three days after the service ended. Apostle Paul was preaching, the service entered into past midnight and no one left. Jesus was preaching and for three days, no man remembered to eat. ",
            "Today, going to church is subject to our mood. After waking up and scrolling through the phone, a sister will now decide whether she'll pity GOD to go to church, or she'll make her hair or do her laundry. Infact when the pastor asks her, she will shamelessly answer, \"my hair was bad\". A brother can miss church because of a football match and it's not a big deal. That ancient hunger, that passion died!"
        ],
        takeaway: "It is not supposed to be so. We still believe in the latter days, the House of GOD should be more desired than the tents of wickedness. It must be better than the former.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "05",
        date: "2026-04-15",
        displayDate: "April 15, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 05",
        paragraphs: [
            "What about zeal? The scripture that reads, <strong>\"the zeal of my Father's house consumes me\"</strong>, was not only a prophecy concerning the LORD Jesus but was also a reality to early believers. The way they gave themselves to the service of the LORD was indeed a sign of how real GOD was to them.",
            "The legacy of Paul and Barnabas was that they were men that hazarded their lives for the gospel. In their days, preaching the gospel was not fancy, it was treated as a crime. Nevertheless they preached knowing either prison or death is awaiting them. ",
            "They were stoned, scourged, humiliated and threatened from speaking in the name of Jesus, yet, while the pain of the scourging is still fresh Peter would say, <strong>\"decide whether we should obey you or GOD\"</strong>. There's something that drove them in such a way that even unto death they couldn't deny GOD.",
            "Look at our generation. How many are zealous for the house and the work of the LORD? We are zealous of being on the display, on flyers and on pulpits, but without all these can we still be zealous? Can we hazard our lives for the gospel if a small offense and we stop going to church. We are begged to serve, that if the church doesn't plan for evangelism we cannot evangelize."
        ],
        takeaway: "Our fathers without means of transportation got themselves to foreign places to spread the gospel. There was no motivation at all in terms of material gain, yet their zeal for GOD burnt like fire in their bossom. Infact their own salutation was already a pickup line for evangelism. The Former Glory!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "04",
        date: "2026-04-14",
        displayDate: "April 14, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 04",
        paragraphs: [
            "In the book of Ezra, we encounter a scenario that perfectly fits the objective of our discourse. <strong>\"Ezra.3.12 - But many of the priests and Levites and chief of the fathers, who were ancient men, that had seen the first house, when the foundation of this house was laid before their eyes, wept with a loud voice; and many shouted aloud for joy:\"</strong>",
            "Here we see another house of GOD being built besides the one King Solomon built. When the foundations are made, the younger generation are seen rejoicing, shouting for joy but some men who were categorized as ancient men wept. They were crying because they had seen the first house and this one that was being made was nothing to compare with it.",
            "It is true even today. The things our generation celebrates as glory, our fathers weep because they saw something greater. When they sang their glory was that the cloud of God's glory descended but when we sing our glory is that we hit the highest note and we made people dance. The ancients know when the gospel was demonstrated by power not just another poetic delivery.",
            "In their days glory was in how many souls they won but today it is in how many denominations we build. When Phillip the evangelist entered Samaria the glory was that he turned the city upside down, today our glory is that a man of God entered the city with a presidential convoy with tight security personnel around them. Meanwhile, many times they leave the territories in the same darkness they found when they came."
        ],
        takeaway: "The ancients cry saying; <strong>\"Haggai.2.3 Who is left among you that saw this house in her first glory? and how do ye see it now? is it not in your eyes in comparison of it as nothing?\"</strong>(KJV) It's an irony because the expectation of heaven is that the glory of the latter house should be greater than of the former.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "03",
        date: "2026-04-13",
        displayDate: "April 13, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 03",
        paragraphs: [
            "Moses stood before Pharaoh and with his scepter began to conjure the supernatural. The sorcerers of Egypt gathered and began to imitate what Moses was doing, but it was not long before they conceded defeat and declared to Pharaoh that whatever Moses was doing was by the finger of the Most High GOD.",
            "In our days, even those that claim to be believers in Christ are likely to attribute supernatural occurrences to witches than to the hand of GOD. An average Christian is inclined to believe a lame can walk by magic and not by the hand of the GOD he serves. It's because we have embraced a Christianity whose best expression is to sell hope every other gathering. ",
            "If a servant of God comes to a congregation full of sick people and says, <strong>\"you will get fine, the LORD loves you and will heal you\"</strong>, then he leaves Without getting anyone healed and another servant comes and lays his hand on the same sick and they are healed, the church will prefer the first servant as true and the last as false. Yes, because the supernatural has become rare.",
            "In the early church it was normal that if Apostle Peter is going to pass in a city they just lay the sick on the road that atleast his shadow should fall on them and they were healed. It was too normal that even when Eutychus fell and died during church service, the sermon didn't stop and no one even shouted, they knew after the service Paul would raise him and it happened. Today cameras will be everywhere and even if it's genuine, it is Christians that will say \"it was arranged\".",
            "Still the Word of GOD echoes that the glory of the latter house would be greater than that of the former. It means as the end approaches, the more the supernatural should be natural in the church. "
        ],
        takeaway: "But there are denominations today that they're comfortable gathering and leave without healing any sick, without changing any life. <em>\"Just give them hope as they continue in they are suffering. Tell them it shall be well yea,\"</em> that's \"true\" Christianity according to the 21st century church.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "02",
        date: "2026-04-12",
        displayDate: "April 12, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 02",
        paragraphs: [
            "When our fathers begin narrating to us the works of the LORD of old, to some of us there's a hunger that sparks to witness those things in our days. Unfortunately, to many especially among the heathen, the stories seem to them merely as fables. But before we blame them, we should recognize that they are yet without faith so they walk by sight.",
            "Names of Patriarchs and Matriarchs continue to be echoed beyond the sanctuary walls when we recount how GOD walked with them in their days. Men that raised many dead like Archbishop Benson Idahosa, women that raised cripples like Kathryn Kuhlman, men that turned cities upside down like John Knox. Others are gone, yet others are alive. While we celebrate them, a question rings, \"did it end with them?\"",
            "Truly GOD is still moving in our days, yet not as in the days of old. Today caananites can stand and blaspheme the name of GOD, and there's no Elijah to call for a contest. Goliath defies the armies of the LORD of hosts, and there are no Davids anymore to confront him. In the days of LORD Jesus, if you asked Him, <strong>\"Are you the one to come or we should wait for another?\"</strong>,  He would heal many sick, raise the dead as an answer to that question. But for us we run to scriptures to defend ourselves.",
            "The intention of GOD was that in the latter days these things would be normal because He has poured His Spirit upon every flesh. When the LORD Jesus said, <strong>\"If you believe in me, these things shall ye do and greater than these shall ye also do\"</strong>, He was not missing words. He knew exactly what GOD was  investing in man."
        ],
        takeaway: "Brethren, let's reason together on this matter and cry to GOD in a moment. Did these things end? Is there anything we didn't get right? Is this what we are seeing truly the glory of the latter house?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        number: "01",
        date: "2026-04-11",
        displayDate: "April 11, 2026",
        title: "THE IRONY: IN AWE OF THE FORMER GLORY 01",
        paragraphs: [
            "Beginning from the scripts and pages of the Holy Bible to the verbal and written history of the acts of GOD, we are compelled to pause and reflect because there seems to be a vast contrast to the current reality.",
            "We cannot in any way deny the facts of the Bible and the history bequeathed us because they are accompanied by a myriad of undeniable proofs, and impregnable pieces of evidence.",
            "From Genesis to the Apocalypse, we see how GOD moved from generation to generation and it was only going from glory to glory. GOD kept manifesting Himself in greater and even much greater dimensions from one dispensation to another.",
            "As the end of days began to draw nigh, He manifested Himself as a man and dwelt among men. After His ascension to His eternal abode, through the Paraclete, yes, the Holy Ghost He decided to tabernacle not just with man but in man.",
            "The more God manifests Himself the more His glory should be visible. This would fulfil the Prophecy of Haggai, that \"the glory of the latter house shall be greater than the former.\"",
            "The church of the 21st century bears witness that reading through scriptures and listening to the stories of old, it seems as though, the former glory was greater. We are amazed by how GOD moved with Enoch, Moses, Joshua, Daniel who existed when the Holy Spirit was not given.",
            "The power of GOD was palpable in the early church that even men that should serve tables like Stephen wrought miracles. In our days when latter glory should be visible, we strive to prove our authenticity by what those of the former glory did."
        ],
        takeaway: "This is an irony. The Sacred Whispers launches an investigation into this by the revelation of the Spirit of GOD.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "41",
        date: "2026-04-10",
        displayDate: "April 10, 2026",
        title: "OH MY TONGUE! 41",
        paragraphs: [
            "We have explored the subject of the Tongue not only as an organ but also as a language. We have seen how powerful the tongue and hence the words thereof are. Consequentially, we have discovered how relationships, civilizations and destinies can be shaped by the tongue.",
            "For every privilege GOD gave us, we shall give an account for it. We shall account for how we used our tongues. <em>\"Matthew.12.36 But I say unto you, That every idle word that men shall speak, they shall give account thereof in the day of judgment.\"</em> (KJV) Some people will miss heaven just because of the tongue.",
            "Henceforth brethren, use your tongue wisely. There are rewards of doing so in time and eternity. <em>\"Psalms.34.12 - What man is he that desireth life, and loveth many days, that he may see good? 13 - Keep thy tongue from evil, and thy lips from speaking guile.\"</em> Your tongue can grant you not only long life but also good.",
            "Whatever you killed by your tongue, by the same give life. The relationships you destroyed, use the tongue to reconstruct. The people you hurt, use the same to heal. The ones you cursed including yourself, use the very tongue to pronounce blessings. Let this be your cry to GOD, \"Holy Father, I am a man of unclean lips, purge me by your mercy. Let my words be seasoned with salt and use me as your mouthpiece. AMEN\""
        ],
        takeaway: "On this subject, The Sacred Whispers wraps it up.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "40",
        date: "2026-04-09",
        displayDate: "April 9, 2026",
        title: "OH MY TONGUE! 40",
        paragraphs: [
            "One of the things that give men identity is the language they speak normally referred to as mother tongue. There is a language that if you speak, people can already tell several things about you. They can tell where you are from, what your tastes and preferences are, just from the tongue you speak.",
            "This also gives a sense of belonging. When men speak the same tongue they easily commune with each other, share burdens and also offer help. Sometimes, just by hearing someone speak your tongue, even if not a relative biologically, you begin to term him or her, your brother or sister.",
            "Believers likewise have a tongue. There's a language that if you speak people should know that you are a Christian. That's how they were able to identify Peter as a disciple of the LORD Jesus. They said, \"your conversation bewrayeth thee, that you are one of them\". There are some words a believer's tongue should never utter, some conversations he should never get involved.",
            "\"Praise the LORD\" should be a normal salutation amongst believers. Phrases like, \"GOD bless you\" should be rhetoric. This is what the scriptures say; <em>\"Ephesians.5.19 speaking to one another in psalms and hymns and spiritual songs, singing and making melody in your heart to the Lord,\"</em> (NKJV). This is how believers should communicate with each other."
        ],
        takeaway: "Friends, can your tongue identify you as a child of GOD? Or you speak everything the world speaks? Words full of grace and seasoned with salt should be native to believers.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "39",
        date: "2026-04-08",
        displayDate: "April 8, 2026",
        title: "OH MY TONGUE! 39",
        paragraphs: [
            "One of the common duties of the believers is soul winning. Many in the world are still bound in the oppressive dungeons of the devil and they need someone to deliver them. Others are innocently ignorant and so they keep perishing. They need someone to bring them enlightenment.",
            "The tongue is one of the powerful tools of SOUL WINNING and this by PREACHING. This is what is recorded in the Bible; <em>\"Romans.10.13 - <strong>For whosoever shall call upon the name of the Lord shall be saved.</strong> 14 - How then shall they call on him in whom they have not believed? <strong>and how shall they believe in him of whom they have not heard?</strong> and how shall they hear without a preacher?\"</em>",
            "From the verses we see that many need to be saved, unfortunately, they have not heard what will cause them to believe unto salvation.",
            "It is an error to assume everyone is in bondage because they rebelled. It could be they have not heard the TRUTH. It is written, they shall know the truth and the truth shall set them free. If bearers of truth don't employ their tongues even their own family will remain oppressed. If that morning Apostle Peter kept quiet, the three thousand souls that were saved would have remained in sin."
        ],
        takeaway: "The kingdom of darkness would have long been depopulated only if more people preached. If we use our tongues for many other things and not to share the truth, many will end in hell, a questionable eternity just because we didn't not discern what a powerful tool we had to save others. Use your tongue to preach.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "38",
        date: "2026-04-07",
        displayDate: "April 7, 2026",
        title: "OH MY TONGUE! 38",
        paragraphs: [
            "The tongue was also designed to BLESS. Blessing refers to pronouncing words in order to confer or invoke divine favour upon someone. Divine favour is that special grace, supernatural kindness, and approval bestowed by GOD upon individuals.",
            "Friend, if all success you have in your life is merited, if all you have you sweated to get, if all you possess can only be attributed to your hardwork, if you deserved every approval you got then even though good, it's a sign that divine favour is missing.",
            "When the blessing of GOD is upon a man, we see that favour will be a cloak around him. He will get opportunities beyond his qualifications, he will sit in places where connections could not get him, he will also receive unusual approval even from strangers. Friends, this blessing can be invoked by the tongue.",
            "Some people don't bless others and they don't bless themselves too. When you say to yourself, \"I will be great, I will not beg\", it is not just a confession but an invocation of divine favour. Sometimes you need to tell your brothers, \"you're designed for greatness, the face of the LORD shine upon you, the LORD be with you\", all these pronunciations are called blessings and they invoke God's favour on his people."
        ],
        takeaway: "See what the scriptures say; <em>\"Psalms.109.17 As he loved cursing, so let it come to him; As he did not delight in blessing, so let it be far from him.\"</em> (NKJV) If you don't delight in blessing people and yourself, blessings will be far from you. Today, use your tongue to bless.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "37",
        date: "2026-04-06",
        displayDate: "April 6, 2026",
        title: "OH MY TONGUE! 37",
        paragraphs: [
            "There is one credential of men with the nomenclature of SONS OF GOD. The LORD Jesus says they are PEACEMAKERS. <em>Matthew.5.9 Blessed are the peacemakers, for they will be called sons of God.</em> (NIV) Peace can barely be made if the tongue is not used.",
            "Two conflicting parties can be reconciled by the tongue of a peacemaker. Normally during conflicts, the involved are angry towards each other, and full of wrath. In such cases amicable conversations cannot hold and so some resort to non verbal expression of their dissatisfaction and they end up hurting each other.",
            "See, how the tongue of a peacemaker works. <em>\"Proverbs.15.1 <strong>A soft answer turneth away wrath:</strong> but grievous words stir up anger.\"</em> There is an answer that has capacity to dissolve anger. Sometimes that answer is \"sorry\" or, \"I take responsibility, it won't happen\". Unfortunately, most of us apply grievous words where soft ones are needed.",
            "Hatred only stays where there's no communication or where soft words are lacking. Someone afflicts pain on another and he goes on to justify why it happened. An excuse is not a soft answer. GOD doesn't approve for men who prove they are right like Saul, but men who can say, \"against you only have I sinned\", like David."
        ],
        takeaway: "You want to see GOD at the end of this pilgrimage? Then read this; <em>\"Hebrews.12.14 Follow peace with all men, and holiness, without which no man shall see the Lord:\"</em> GOD will always choose men that follow peace over those that seek to be right. Use your tongue to make peace.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "36",
        date: "2026-04-05",
        displayDate: "April 5, 2026",
        title: "OH MY TONGUE! 36",
        paragraphs: [
            "One of the best things that happen to The church and hence a generation is attaining unity. When people are united, there's barely nothing they cannot achieve. The tongue is a powerful tool that when accurately deployed can foster UNITY.",
            "When the enemy seeks to destroy a home, spouses will have divided tongues. To weaken the church he divides our speech. To wreck the prosperity of a nation he causes her citizens to speak different languages. Success becomes delayed, projects are halted and growth remains limited.",
            "One of the things the LORD Jesus Christ prayed for us was this; <em>\"John.17.11 And now I am no more in the world, but these are in the world, and I come to thee. Holy Father, <strong>keep through thine own name those whom thou hast given me, that they may be one, as we are.</strong>\"</em> (KJV)"
        ],
        takeaway: "A church that speaks with one tongue cannot be defeated. A family that speaks with one tongue cannot be broken. A nation that speaks one tongue must conquer. Let your tongue be that weapon that shall cause unity and not division.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "35",
        date: "2026-04-04",
        displayDate: "April 4, 2026",
        title: "OH MY TONGUE! 35",
        paragraphs: [
            "The tongue can also bring about HEALING. Healing in this aspect is restoring someone or something to soundness. Many are wounded, many are crippled, many are broken, yet through words they can be restored.",
            "It is recorded in the Holy Writ how GOD sent His Word and healed them. The LORD Jesus Christ during the dispensation of His sojourning on earth practiced this reality. The servant of the centurion laid on the sickbed until the LORD sent a Word and he was healed in the selfsame hour.",
            "Those with physical challenges can receive restoration just through a word. Sometimes all the blind needs to hear is, \"receive your sight\", a crippled needs to hear, \"in the name of Jesus Christ, arise and walk\", a leprous needs to hear, \"be ye clean\" and they will be.",
            "Nothing is impossible to them that believe, yet believing only comes by hearing. How will they hear if we withhold our tongues or if we speak carelessly?",
            "Words can bring healing to a fading dream. There's a man that all he needs to hear to succeed is, \"you can do it!\". There is a brokenhearted friend and all she needs to hear is, \"everything happens for the good of them that love the LORD\". A very discouraged fellow can be revived by hearing, \"the LORD is your strength\"."
        ],
        takeaway: "The tongue can administer healing to many situations but if we don't utilize this or if we use it wrongly, the opposite of healing will be true.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "34",
        date: "2026-04-03",
        displayDate: "April 3, 2026",
        title: "OH MY TONGUE! 34",
        paragraphs: [
            "The tongue is a tool that engenders CHANGE. When we started discussing this subject, we saw that having tongues is a privilege and a blessing indeed. Many times we underutilize the capabilities that the tongues have. In this episode we see how tongues are change agents.",
            "The LORD Jesus said, <em>\"Mark.11.23 For verily I say unto you, That <strong>whosoever shall say</strong> unto this mountain, Be thou removed, and be thou cast into the sea; and shall not doubt in his heart, but shall believe that those things which he saith shall come to pass; he shall have whatsoever he saith.\"</em> (KJV)",
            "The LORD acknowledges that we will encounter mountains. Then He says if we believe, we should SAY unto the mountain, \"Be thou removed\", and it will happen.",
            "Mountains can represent limitations in life, hindrances and embargoes of every kind. We know that GOD is powerful and can do all things, yet He has empowered us to cause the change we need. If you have faith and you don't speak, your faith is dead. The mountain you're waiting for GOD to remove, GOD is waiting for you to use your tongue and speak to it. Speak to the mountain!",
            "How come a witch can use his tongue and change your destiny, and you cannot use your tongue to change your situation? Let's wake up to realize that our tongues are meant for more and that the change we have desired to see for a long time could just be behind our lips."
        ],
        takeaway: "If Joshua didn't speak, the sun wouldn't have stopped. No man's life in scripture changed in their silence, they spoke the change into existence. Use your tongue today to engender that change.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "33",
        date: "2026-04-02",
        displayDate: "April 2, 2026",
        title: "OH MY TONGUE! 33",
        paragraphs: [
            "We have seen that the tongue was meant to enhance robust relationship with man and with GOD thus attaining to the Kingdom mandate. Over the chapters we have explored how the tongue has been misused against man and to the detriment of our relationship with GOD.",
            "The purpose of this discourse will not be complete unless we begin an exploration of how the tongues can change lives and hence the world in a positive way.",
            "Tongues are designed to give life. It is written in Proverbs 18:21, <em>\"Death and life are in the power of the tongue: and they that love it shall eat the fruit thereof.\"</em> The LORD Jesus Christ spake in corroboration to this fact saying, \"The words I speak to you are Spirit and they are LIFE.\"",
            "In our previous discussions all those ways that the tongues were wrongly used eventually administered death to; relationships, visions, purposes, businesses, marriages, families, nations, fellowships and even physical lives. The good news is that tongues too can administer life.",
            "God took the Prophet Ezekiel in a valley of dry bones and the prophet was not sure the bones could live again. GOD in His power didn't command the bones to rise but he told Ezekiel to exercise His tongues by speaking to the bones. GOD was revealing to him, how tongues can administer life and surely when he did, what was exceedingly dry bones became exceedingly great army."
        ],
        takeaway: "Friend, what hopeless situation are you facing? How dead are your relationships? How dead is your business? How dry is your marital and family ties? Listen, if by the tongue dry bones could live, then by the tongue you can bring all these back to life. Command those situations to live again, there's power on your tongue.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "32",
        date: "2026-04-01",
        displayDate: "April 1, 2026",
        title: "OH MY TONGUE! 32",
        paragraphs: [
            "It feels great to be trusted. However, it remains impossible for men to see the hearts and the thoughts of other men. This is why we often make solemn statements and promise to undertake something or we make statements to affirm that something is the case. This is called <strong>SWEARING</strong> and we sin against GOD doing that.",
            "During court sessions the plaintiff and the defendant will all swear that their statements are going to be nothing but truth. Their hands on the bible and they often swear in the name of GOD, then they go on lying.",
            "A politician or a leader taking an oath of office swears how he will discharge his duties for the welfare of the citizens, and he concludes with \"GOD help me\", meanwhile he's eying the resources and is planning on how to misappropriate them. After using GOD and His Word to get trust, we go on to do the opposite and thus tarnishing the name of the LORD. Will we go unpunished?",
            "Man is also an emotional being, and so we find ourselves excited sometimes. In the moment of excitement people make promises and swear on great and dangerous things. Do you know breaking oaths has grievous consequences?"
        ],
        takeaway: "Man, as well as circumstances can change. While swearing, you don't know what can change tomorrow. You might not feel the same way as yesterday, the people you swore to might even change, yet the vow should go unbroken. That's why the LORD Jesus said, <em>\"Do not swear, let your yea be yea, and your nay be nay\"</em>. Do you know some limitations you're facing were caused by the vows you made and others that you broke? Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "31",
        date: "2026-03-31",
        displayDate: "March 31, 2026",
        title: "OH MY TONGUE! 31",
        paragraphs: [
            "One of the greatest lessons that can be rendered to this generation is that it is normal for one not to know everything. If we don't acknowledge that we don't know, then we close the door to new knowledge and thus despise wisdom.",
            "To lead a purposeful life, continuous learning is a non-negotiable requirement. It is unfortunate that many believe they already know everything. The things of GOD are spiritual and they cannot be discerned carnally and so it takes walking in the spirit and seeking God daily to decipher spiritual things.",
            "Another undoing of the tongues is; <em>DESPISING SPIRITUAL THINGS</em>. A man who walks in the flesh wants to comment on Spiritual matters too. Another without a prayer life wants to teach about speaking with tongues. There's another whose bible is dusty because he doesn't read it, he wants to prove that miracles are unreal. Friend, you don't know!",
            "This is the tragedy friend, that what you speak against will never become your reality. You speak against miracles? One day you'll desperately need one but it won't come. The gifts if the spirit you despise, you'll see others walking in them while you continue opposing, meanwhile a times you needed them to fulfil your purpose."
        ],
        takeaway: "And the ultimate price of despising spiritual things is the judgement of GOD. See what the scriptures say; <em>Jude.1.10 But these speak evil of those things which they know not: but what they know naturally, as brute beasts, in those things they corrupt themselves.</em> (KJV) Don't speak of things you know not. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "30",
        date: "2026-03-30",
        displayDate: "March 30, 2026",
        title: "OH MY TONGUE! 30",
        paragraphs: [
            "There is a generation that does not know how to bridle their tongues. They speak about anything and everything. Many of them believe every topic of discussion is an invitation for their input. There's a revelation in <em>Proverbs 10:19 That in the multitude of words, transgression does not lack</em>. A talkative is likely a perpetual sinner.",
            "In many words, many sin against GOD through BLASPHEMY. Blasphemy is when someone insults or talks contemptuously or reviles GOD or the Holy things of GOD. I have seen in my generation people that have no iota of fear for GOD.",
            "Our GOD is abounding in mercy and slow to anger. When people talk down on Him, when they despise His Holiness and His hosts, He might not respond immediately because He doesn't delight in people perishing. Unfortunately, man sees this not as an act of mercy but as a proof that their railing accusations were true. They're deluded until destruction finally strikes."
        ],
        takeaway: "There are things that cannot be used to make fun. They are to be treated with utmost reverence. Do you know that there is a sin that cannot be forgiven? Yes, the forgiving GOD can forgive all sins but not blasphemy against the Holy Spirit. Friend, your tongue can deny you salvation and take you to eternal damnation. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "29",
        date: "2026-03-29",
        displayDate: "March 29, 2026",
        title: "OH MY TONGUE! 29",
        paragraphs: [
            "In the book of Hebrews, we find a verse that says, \"Without Faith it is impossible to please GOD\". It means a doubtful man cannot please GOD. The Apostle John says in his Epistle that a doubtful person is one double minded in his ways and the decree of such a one is that he should not suppose to receive anything from the LORD.",
            "The tongue has been wrongly used to express DOUBT and UNBELIEF towards GOD. A double minded man already has an experience of GOD but still his mind tries to limit God to human capacities.",
            "Looking around to see the works of the LORD, going back in time to see the things He has done, man is expected to come to the understanding that GOD is not man and that unlike man, there's nothing GOD cannot do. Despite all these, men time and again doubt the ability of GOD.",
            "The question GOD hates is, \"CAN GOD...?\". When the Israelites asked \"Can God prepare a table in the wilderness, they truly saw Him do it but they died from the rage that the question provokes. Another man doubted that GOD would cause abundance out of scarcity in a day, he saw it but he perished before tasting it. Speaking doubtful words to challenge GOD is a grievous sin."
        ],
        takeaway: "When it is about men, you can ask, \"can he do this, can he change that, can he help?\", but when it comes to GOD, that question is absurd and contemptuous because there is nothing He cannot do. The judgement of GOD for those that speak doubt and unbelief is that they will never enter into REST. Oh my tongue. Sad!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "28",
        date: "2026-03-28",
        displayDate: "March 28, 2026",
        title: "OH MY TONGUE! 28",
        paragraphs: [
            "GOD can not and has never failed before. He has never disappointed and every single time He proves faithful. It is for this reason that He demands to be trusted. Avenues like prayer and praises have been put in place to enable the insufficient man relate with the all sufficient GOD who willingly and lovingly is always ready to help.",
            "The LORD Jesus Christ in the gospels told us something; \"ASK and it shall be given, SEEK you shall find, KNOCK and the door shall be opened into you.\" Unfortunately, man has often abandoned ASKING, SEEKING AND KNOCKING, and they invented MURMURING which is also called COMPLAINING.",
            "When a man complains, he proves that he doesn't have faith in GOD and is accusing GOD of unfaithfulness. If you knew GOD can change your situation, you wouldn't have complained. Meaning your complaint was putting GOD to test. Murmuring provokes the anger of God and it is a sin. Friend, complaining is not prayer, GOD answers prayer, not complaints.",
            "You look at the content of people's prayer and it's all complains. Look at the way Jesus taught us to pray, no single complaint. As long as Hannah complained of Peninah's atrocities, she remained barren until the day she decided to pray aright."
        ],
        takeaway: "Could it be that your tongue has attracted the wrath of GOD because it is swift to complain? Could it be that your prayers remain unanswered because instead of supplications and petitions they were just murmurings? Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "27",
        date: "2026-03-27",
        displayDate: "March 27, 2026",
        title: "OH MY TONGUE! 27",
        paragraphs: [
            "While not speaking with GOD is an error, using the tongue against GOD is even a greater error. Some people, instead of using their tongues to commune with GOD and to praise Him, they use them in many ways to offend and provoke GOD. Our GOD does not just speak He also hears. He gave the seeing eyes and the hearing ears and so just as He sees, He hears everything we utter.",
            "MOCKING GOD is one of the ways many have used their tongue to their own undoing. Mocking refers to treating someone with contempt or ridicule. This comes about when the fear of GOD has departed from the hearts of men.",
            "When you see comedians using the name of GOD to crack jokes and believers laugh in excitement, know that mockery has been normalized. The name of GOD that historically men were afraid of mentioning, yes, men dreaded and hallowed the name of the LORD, yet today men will profane it and claim they were joking.",
            "A sister that knows her job came when she served her dignity on the plate of compromise comes to church to give GOD glory. The brother that duped people through cyber crime is testifying how GOD prospered Him. People lie and exaggerate in the name of the LORD. They swear and take oaths in God's name when they know well they're lying. That's mockery!"
        ],
        takeaway: "We have so much held the name of the LORD in disrepute that when we call upon it, we no longer experience power. The same name you have used to coin your jokes from how will you with the same tongue cast out a devil? GOD cannot be mocked and He says all these things will be judged. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "26",
        date: "2026-03-26",
        displayDate: "March 26, 2026",
        title: "OH MY TONGUE! 26",
        paragraphs: [
            "It is an error for a man to spent a whole day communing with creation and not once the creator. GOD made us, He knows how we should go about life and the purposes bestowed upon us.",
            "If we don't use our tongues to perpetually communicate with him, we are risking our lives and those of men tied to us. It is like a pilot in air who has decided to navigate without the radar. Crushing remains a highly possible outcome in those circumstances.",
            "There are things you need in time that are a mystery and GOD would like to show you, unfortunately you don't talk with him. <em>Jeremiah 33:3 Call unto me, and I will answer thee, and show thee great and mighty things which thou knowest not.</em> The reason most of us have so long remained in darkness is because we have refused to commune with GOD.",
            "We need equipment to carry out our mandates on earth effectively and many times we seem ineffective or incapacitated. The reason being, we have stopped our tongues from speaking with GOD. <em>\"James 4:2 Ye lust, and have not: ye kill, and desire to have and cannot obtain: ye fight and war, yet ye have not, because ye ask not.\"</em>",
            "God is clearly calling men to the place of communion. Throughout the scriptures you see GOD saying things like, \"Call unto me, Come let's argue together, Bring your reasons, ask and it shall be given...\". All these phrases are a call from GOD that we should engage our tongues to talk with him."
        ],
        takeaway: "If we do everything with our tongues and not commune with GOD, we have misused our tongues. We have missed many things that GOD would have us do and possess because we didn't discern what a privilege our tongues are. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "25",
        date: "2026-03-25",
        displayDate: "March 25, 2026",
        title: "OH MY TONGUE! 25",
        paragraphs: [
            "When we began exploring this subject, we saw that tongues were given by GOD to enhance communion among men. We saw that when men use their tongues in the right way, massive impact will be witnessed unlike ever before. Unfortunately there are many ways our tongues have been misused and just the way they can build, they can as well destroy as we have discussed in previous episodes.",
            "Tongues were also given so that man can COMMUNE WITH GOD. In Eden GOD kept talking with Adam giving him directions and instructions. Before Adam spoke with Eve, he was already speaking with Eve. GOD is interested in speaking with us more than even fellow men.",
            "When Adam fell for satan's deception, we see the voice of GOD coming into the garden calling out, \"Adam, where are you?\" This voice sounds like one of a lover longing to commune with the one he loves. It is obvious the LORD used to commune with Adam and on this day Adam was missing from their meeting place, so GOD came looking for Him. This is a pleasant reality that GOD loves to speak with us and tongues are given to facilitate that.",
            "GOD designed an infrastructure by which man could continue communing with Him called PRAYER. In the gospel of Luke we are told, \"Man ought always to pray and not to faint\", yes, GOD wants to talk with us, not once in a while but ALWAYS. Apostle Paul reiterates this, saying, \"Pray without ceasing\". GOD is interested in speaking with us and so if one uses his tongue to talk with men only and not with GOD, he has underutilized that privilege."
        ],
        takeaway: "Friend, did you know you can talk with your creator? That great one, the owner of everything created? The one we worship daily can talk with you only if you can talk to Him and your tongue makes it possible. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "24",
        date: "2026-03-24",
        displayDate: "March 24, 2026",
        title: "OH MY TONGUE! 24",
        paragraphs: [
            "The goal of every boaster is that he will be highly esteemed, what he looks for is glory. This kind of pursuit only makes a man an enemy of GOD because only GOD is Worthy of All the glory. There are several incidents in the Bible when GOD responded to boasters with such swift force.",
            "King Nebuchadnezzar ate grass like a beast for seven years because he boasted. Senacherrib was another king that boasted and GOD destroyed him right before his gods. There are men and women boasting because of their positions and wealth. They feel untouchable and expect men to worship them, such are enemies of GOD.",
            "We see \"holy\" boasters today just as before. They boast of how long they can pray, how committed they are in their service to GOD. Many times they speak, not to inspire, not to provoke genuine hunger in men but to show them that he's not a mortal. People boast how they have never sinned like others and how disciplined they are. Oh, let no man glory except in the LORD.",
            "The pharisee in the bible boasted about how he fasted, prayed, and gave faithfully. GOD rejected his prayer and accepted that of a tax collector who never did the above. Any time a man boasts, he denies GOD glory due to His name. So Apostle Paul says, we are saved, yet not of our works but by God's grace."
        ],
        takeaway: "Boasting even in good things, makes the good things lack weight in the spirit. Could this be why your spiritual walk is unfruitful? Maybe, because you use it to prove a point and not to prove Christ Jesus. Oh My Tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "23",
        date: "2026-03-23",
        displayDate: "March 23, 2026",
        title: "OH MY TONGUE! 23",
        paragraphs: [
            "If one cannot obtain a good name through his conduct or well doing, he goes on to deploy the tongue in creating one for himself. He will speak GREAT SWELLING WORDS which is also called BOASTING. Boasting is to speak of with pride, vanity or exultation with a view for self accommodation and or self glorification. This too is a wrong use of the tongue.",
            "Boasting often consists of empty words when a man is in desperate pursuit of popularity. The many things we hear people speak of themselves so that they can be held in high regard are often vain. Boasting can contain both lies and exaggeration at the same time just to achieve one goal, that men will develop a certain positive perception of a man.",
            "Boasting creates a fake impression which often fails when character is put to test. It has a stench of pride which means boasters are resisted by GOD Himself. When a boaster is in trouble, he cannot reach out for help because he has already presented himself as a mighty self sufficient person. The first being to boast was Lucifer who's now satan, because of his beauty and brilliance in the angelic ranks. See his fate!"
        ],
        takeaway: "Boasters are miserable because no one wants their company. They intimidate everyone with swelling words about themselves and so anyone around them feels unworthy and inferior. Others are Christians that boast of their Christian walk, not knowing it's already a sin doing that. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "22",
        date: "2026-03-22",
        displayDate: "March 22, 2026",
        title: "OH MY TONGUE! 22",
        paragraphs: [
            "Do you know that satan doesn't have anything good to say about anyone? He is obviously bad and doesn't want anyone else to be associated with good. Even though Job was a blameless and holy man in his generation, satan refused to acknowledge it and went on to subject him to painful circumstances.",
            "Do you realize that after his attempts to make Job to sin failed, he never went back to tell GOD, \"indeed Job is a blameless man\", he just can't do that. Unfortunately, that is how many people and moreso Christians behave. They hate their fellows who have a good name and therefore go on to work with satan to make sure the good name is tarnished.",
            "A good name as it is in the holy writ, is far much valuable than fine gold. A business with a good name prospers, a lady with a good name will have suitors fight for her, a leader with a good name will effortlessly garner followership. A good name can open great doors and attract favor more than affluence. Slander is that tool satan and his cohorts on earth use to derail people with good names."
        ],
        takeaway: "Bro is unmarried because he was slandered. Someone was denied a job because a foolish cousin slandered him to the potential employer. Business deals have ended unexpectedly because someone slandered. There's a punishment for all these though, God sees. O evil tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "21",
        date: "2026-03-21",
        displayDate: "March 21, 2026",
        title: "OH MY TONGUE! 21",
        paragraphs: [
            "The other way through which the tongue has been misused is through SLANDER. While gossiping is about meddling in people's private affairs based on rumors, slander is a FALSE spoken statement intended to DAMAGE the GOOD OPINION people have of somebody. Many have slandered and many have become victims of slander.",
            "You can be walking before men with a clear conscience, not knowing that people have different versions of different stories about you. There are stories told among people about you that it is better your ear never gets to hear. Many times, the true story of your life is only known between you and GOD.",
            "While LORD Jesus went about doing diverse miracles by the finger of GOD, news rooms were reporting that He was servicing the altar of Beelzebub. Even John the Baptist while congregations went after him, the slanderers said he was operating by a demon.",
            "Only Joseph knows he is sexually pure, but the whole world has a story that he tried to assault his employer's wife. I'm sure many were saying, \"if he dared his employer's wife, how many more ladies has he slept with.\" When they sought for GOD in the secret in prayer and fasting no man spoke, now God is using them and suddenly it is said they are using diabolic powers. Oh evil tongue!",
            "Slander can damage someone's reputation in a split second and sometimes the damage is irrecoverable. The whole world can turn against an innocent man, many have been wrongly judged because a man slandered."
        ],
        takeaway: "If you pull down your brother through slander, will you be lifted in his stead? And you that spreads false information about someone, will the just GOD leave you unpunished? Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "20",
        date: "2026-03-20",
        displayDate: "March 20, 2026",
        title: "OH MY TONGUE! 20",
        paragraphs: [
            "When communion is robust, the church thrives but when it is injured the church only survives. In the multitude of counsel there is safety but when counsellors turn into gossipers it is risky. There is no man without a secret life which might either be good or bad, but many choose to maintain a healthy public appearance when their private lives long became an aberration.",
            "There is a deficiency in man that even if someone repented, man will still try to associate him with his past. So even though Lord Jesus ate in his house, He brought him salvation, he restored everything he had extorted from people, yet people still call him Zacchaeus the tax collector.",
            "Everyone was on that highway when he cried, \"mercy o son of David\", they saw Jesus give him sight, yet until today we call him \"blind\" Bartimaeus. So a brother can repent that he used to steal before, and men will now call him, \"brother A the one who used to steal.",
            "So people have decided to confide in a few, unfortunately GOSSIP proves there's no confidence in the confidants. Young people are dying in secret sins and they prefer so because if they seek help, the whole world will know that they masturbated. Couples are smiling on camera whilst their home is nothing to talk about, but they prefer that pain to the shame of their nakedness being on public display.",
            "The scriptures tell us, \"Confess your sins one to another that you may be healed,\" if you confess to a gossiper you'll be depressed. O gossiper. See what the scriptures say, <em>\"Proverbs.20.19 <strong>A gossip tells secrets, so don't hang around with someone who talks too much</strong>.\"</em> (NLT)"
        ],
        takeaway: "Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "19",
        date: "2026-03-19",
        displayDate: "March 19, 2026",
        title: "OH MY TONGUE! 19",
        paragraphs: [
            "There is a sister who was so committed in church, these days you don't see her again. What happened? That brother we evangelized, got him saved, baptized and brought him to church, we saw him back to the same way of life. What happened? People used to flood pastor's office on Wednesdays for counsel, but today it's only one or two people, and sometimes none. What really happened?",
            "Was the preaching dry? But no, many were blessed. Did anyone fight them or maybe said something that offended them? Or, let's modify our services to suit the youth. Maybe they moved out because our sound systems were not too good and our hymns are too old. Maybe not songs, our sermons are too judging, we need to be lenient to accomodate many people.",
            "Why is it that we have applied the strategies above and still there's no change. We even advised the man of GOD to counsel people with the words their itchy ears want to hear but still they're not coming for counseling. Many have resorted to secular counsellors down the streets and others source counsels online, yes, on Chatgpt. What really happened?",
            "GOSSIP HAPPENED! The sister opened her secret struggles with you, now the entire choir knows that she fornicated on valentine's day. How can she come to church? The brother you preached to and won to Christ, you now told everyone how addicted he was to hard drugs, parents are telling their children to sideline him, why will he come to church?",
            "The secrets of their bedroom that they opened up to pastor, the secretary was at the door eavesdropping and now the entire church knows that the man is impotent. How will they continue the counselling sessions when everyone is a gossiper? Atleast the psychologist down the street has learnt a little about confidentiality."
        ],
        takeaway: "Gossip is a destroyer, it is a catalyst, it is a fire. The tongue of a gossip is a killer sword. Must you meddle in private affairs of other people? Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "18",
        date: "2026-03-18",
        displayDate: "March 18, 2026",
        title: "OH MY TONGUE! 18",
        paragraphs: [
            "There are many topics men can deliberate on as regards the affairs of this world. There are those that discuss business, religion, politics, ideas and such and yet there is another category that discusses other people's lives. This is among the major ways that tongues have been misused. It is called <em>GOSSIPING</em>. A gossip is an idle talk or rumor, especially unconfirmed information about another person's private affairs.",
            "There are brethren that every moment they meet all their discussions are centered on someone else. Once they finish talking about one, they move to the next person. Note that gossip is often made of rumors, unconfirmed information and it's about someone's personal life. To some people, it is a hobby to meddle in private affairs of other people.",
            "Gossipers are both <em>hypocritical and dangerous</em>. Hypocritical because they can never talk in the presence of their subject and sometimes after gossiping people, they will go to gossip with them about the person they were gossiping them with. Dangerous because they fuel quarrels and damage relationships. Many of us including you beloved reader, have been victims of this.",
            "Any unconfirmed information about someone that you spoke with others as though it was truth, that was gossip. And gossip is sin. See what the scriptures say; <em>\"Proverbs.16.28 A perverse man stirs up dissension, and <strong>a gossip separates close friends</strong>.\"</em> <em>\"Proverbs.26.20 Without wood a fire goes out; <strong>without gossip a quarrel dies down</strong>.\"</em>"
        ],
        takeaway: "Wait, could it be that you ended a destiny relationship because of a gossip? The person you're at loggerheads with, could it be based on a gossip? As long as your decision was made from a talebearer's idle talk and that the information was not yet confirmed as true, you fell in the traps of a gossiper. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "17",
        date: "2026-03-17",
        displayDate: "March 17, 2026",
        title: "OH MY TONGUE! 17",
        paragraphs: [
            "There is always a temptation to create an impression that our lives are better than others and for believers that our walk with GOD is in a heightened dimension than the others and in these things we do err. This is where <strong>EXAGGERATION</strong> as a wrong tongue is employed.",
            "Exaggerating means to represent something as better, worse, more important or less important than it is. It is not outrightly a lie but an <em>effectively stretched truth</em>. This use of tongues can take a generation on a misleading trajectory to unknown destinies.",
            "The person doing well in life says how he went through near death experiences just to break through. When they are done describing how they made it, at the back of everyone's minds they are champions, they are beyond normal. Some will say how they never slept, how they began empires without money, without help and without any skills. Many times these are exaggerations.",
            "The person going through difficulties too tries to prove why it's actually impossible for him to rise beyond the limits. He exaggerates the pain, if he talks about how everyone is not willing to help him, what a disadvantaged background he is from then you might conclude that his lack of drive to make it, is justified.",
            "On pulpits we give testimonies that have been exaggerated. It is true a miracle happened, but was it as spectacular as you put it? Why do we think it's lesser a testimony to say, \"I was sick and GOD healed me,\" that we must say heavy things like, \"When there was no hope of recovery, I saw two angels with stethoscopes...\".. The problem is exaggeration can not easily be detected."
        ],
        takeaway: "People have embarked on strange fasts because they listened to exaggerated stories of other people's encounters. Others give, not for Love of God or His work but just to attain an exaggerated version of someone else's testimony. An exaggerated truth is a lie. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "16",
        date: "2026-03-16",
        displayDate: "March 16, 2026",
        title: "OH MY TONGUE! 16",
        paragraphs: [
            "The principle that enables two people to walk together is that they must agree. Any kingdom assignment that will prosper requires the people involved to agree. Marriages that thrive and survive the tides of time has a husband and a wife who have cultivated the art of agreeing to each other.",
            "In the gospels, the LORD Jesus says, \"if two of you agree on earth as touching a matter, it shall be done by GOD\", He further says, \"Whatever two bind on earth it shall be bound in heaven and whatever they loose on earth shall be loosed in heaven.\" All these exploits are achievable only when men agree.",
            "The adversary knowing well that if men agree perpetually his agenda will be thwarted, he deploys a weapon called <em>ARGUMENTS</em>. Many arguments are an orchestration from the kingdom of darkness and tongues are actively involved. Great relationships have scattered, beautiful homes broken, enmity between people have come about and in dire circumstances people have died from something that began as an argument.",
            "<em>2Timothy.2.23 - Don't have anything to do with <strong>foolish and stupid arguments, because you know they produce quarrels. 24 - And the Lord's servant must not quarrel</strong>; instead, he must be kind to everyone, able to teach, not resentful.</em>"
        ],
        takeaway: "Some arguments are demonically inspired because they can start from a very minute and negligible issue and leave unimaginable damage. It was demons that borrowed yours and lend their tongues to the involved. Oh my tongue! When will you learn that argument is not communication?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "15",
        date: "2026-03-15",
        displayDate: "March 15, 2026",
        title: "OH MY TONGUE! 15",
        paragraphs: [
            "The scriptures reveal to us that the heart of man is greatly deceitful. That someone laughs with you is not evidence that they are happy with you. A man can talk peace with you when there is war in their hearts. Infact it is so ironic that sometimes your greatest enemies are those you genuinely consider best friends. This is to tell us, many men want to see you down than they want to see you up.",
            "Enemies can pull you down by criticism but if you don't fall, your frie-nemies will pull you down through flattering. Friend, you can be praised into hell, trust this. See, infact there's a possibility that flattering is more poisonous than criticism. Look at what Christ Jesus taught;",
            "<em>Luke.6.26 Woe to (alas for) you when everyone speaks fairly and handsomely of you <strong>and praises you, for even so their forefathers did to the false prophets</strong>.</em> (AMP) They praised FALSE prophets. They knew these prophets are on the wrong path but to keep them in error, they put their tongues of praise on them.",
            "Do you know why king Saul sought to kill David? It is when women began to praise David in the presence of the king saying he had done valiantly than the king. Young men of king Rehoboam flattered him that as king he shouldn't listen to the cries of people. They hailed him to usurp power and that is how the kingdom was torn apart.",
            "Eei, Feminists are telling you sister that you are too big to submit to your husband, they're flattering you. Sir, you want to apologize to your wife and your \"frie-nemies\" are telling you to uphold your ego, that there are many single ladies looking for husbands. When you lose your marriage you'll know you were flattered."
        ],
        takeaway: "Bro, they're saying you have more anointing so you should break from your spiritual mentors and start a ministry. When you struggle for ten years and those people are nowhere, you'll know that indeed you were flattered. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "14",
        date: "2026-03-14",
        displayDate: "March 14, 2026",
        title: "OH MY TONGUE! 14",
        paragraphs: [
            "There are people who have become complacent while there are those who are doing more than is required of them. There is another category of those doing things that are uncouth and indecent and they barely care. Investigating into such matters, we find the tongues as one of the perpetrators, a culprit to these circumstances.",
            "This is the other way the tongue is misused _ FLATTERING. Flattering is excessive praises and compliments. Man is often drawn to the praises of other men. There are people who began doing something and people began to praise them very early and so they thought they had arrived and that's where their growth stopped.",
            "In the current generation we see in campuses people who are yet to grow, just because they are leaders, they are called fellowship pastors, spiritual mamas and papas. People around them flatter them to believe they're truly accomplished servants of GOD and you'll know it when they begin to demand honor even from elders. They have been flattered.",
            "A generation begins to praise ladies with a certain bodily appearance and now many are getting surgeries to appear like what they are not. Many want to be as naked as possible because they were told they ware sexy. See the indecent exposure and everyday they want to do more just so that praises will not cease. oh siz, you were flattered.",
            "They praise your sermons that they are balanced and non judgemental. Now you don't seek the Holy Spirit for messages, you look at what will earn you more praise. How can you rebuke immorality when 95% of those clapping for you are victims, so you prefer their claps more than their souls. Man of God you were flattered."
        ],
        takeaway: "Be careful of the praises of men. Do not be flattered and also do not flatter. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "13",
        date: "2026-03-13",
        displayDate: "March 13, 2026",
        title: "OH MY TONGUE! 13",
        paragraphs: [
            "There are dreams that remained unfulfilled, projects uncompleted and ministry abandoned because the tongues were misused. It is not every man that stopped actually deliberately failed, if you diligently investigate you will discover that someone's tongue was responsible.",
            "This is another way the tongue has been misused; TO DISCOURAGE. Discouraging words are poisonous. They can demoralize a person, weaken him and throw him to dispair. Man is not an island to himself and so he needs men and women to hold his hands for his or her purpose to be realized. Unfortunately, many people want to be the focus and no one else. Once someone begins to show determination to make change and impact, they begin to unleash discouraging tongues.",
            "This was the story of Nehemiah when GOD began to use Him to rebuild the wall of Jerusalem. Tobias and Sanballat understood well how discouragement can make men give up on destiny and they used it again Nehemiah and his men.",
            "See the words of these accomplices; Nehemiah.4.2 - and in the presence of his associates and the army of Samaria, he said, <em>\"What are those feeble Jews doing? Will they restore their wall? Will they offer sacrifices? Will they finish in a day? Can they bring the stones back to life from those heaps of rubble-burned as they are?\"</em> 3 - Tobiah the Ammonite, who was at his side, said, <em>\"What they are building-if even a fox climbed up on it, he would break down their wall of stones!\"</em>",
            "All these words were meant to discourage and at some point the hands of the men doing the work weakened because of constant discouragement. That's how still people use their tongues today. When they know you can do it, they'll say you can't.",
            "Sometimes when they give you a list of people that failed it's a tactic to discourage you. When Eliab knows you're going to kill Goliath, he will say you're just proud and you want attention. If you hear him, you'll postpone your greatness."
        ],
        takeaway: "You that your tongue has discouraged to the point of shutting down many great purposes, whose army do you belong to? Obviously, not God's.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "12",
        date: "2026-03-12",
        displayDate: "March 12, 2026",
        title: "OH MY TONGUE! 12",
        paragraphs: [
            "The heart continues to be the theatre from which everything that pertains to a man's life proceeds. The preachers echoes, \"Guard your heart with all diligence for out of it are the issues of life\". The LORD Jesus corroborates this truth when He says, \"Out of the abundance of the heart, the mouth speaks.\" It means, a man's tongues proceeds from the content of his heart.",
            "Having established this truth, we look at another way the tongue is misused which is <em>CRUDE JOKES</em>. When we began divulging this subject, we saw that words create. When Spirits speak, their words cause what they have said to find substance and manifest. Throughout the hallowed scriptures, there is no spiritual man that ever joked.",
            "Imagine that after Moses descends from the mountains and giving people the commandments of GOD, he now stands one day to say, \"Some of those things I told you were jokes\". That would make the entire message to lose intergrity. Christ Jesus our Lord, with all His interesting teachings and parables, he never joked. Because words are not just vocabularies, they are spirit and they are life.",
            "Worse in our generation is not even jokes but CRUDE jokes. People joke about holy things and they think they're free once they say it was jokes. People speak vulgarly in the name of jokes, unfortunately, the devil who is waiting to accuse you doesn't recognize jokes. There are some people that while <em>joking</em>, cursed their own lineage, closed their doors, shut out helpers.",
            "In jokes a sister said she will never marry and she forgot because it was just jokes. Spirits took it seriously and every time a man comes near her, break-up is certain because since she spoke it was marked and the accuser is saying, \"who is this trying to go against own prophecy\". See what the scriptures say; \"Ephesians.5.3 - <em>But among you there <strong>must not be even a hint of</strong> sexual immorality, or of any kind of impurity, or of greed, because these are improper for God's holy people. 4 - Nor should there be obscenity, foolish talk or <strong>COARSE JOKING</strong>, which are out of place, but rather thanksgiving.</em>\""
        ],
        takeaway: "According to this scripture, crude jokes is just as impure as the sin of immorality. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "11",
        date: "2026-03-11",
        displayDate: "March 11, 2026",
        title: "OH MY TONGUE! 11",
        paragraphs: [
            "Many believe that as long as one has a tongue, he is entitled to talk. Just because you know HOW to speak doesn't mean you have WHAT to speak. The wise king Solomon said, <em>\"where there is much talk, transgression does not lack.\"</em> There are many people that talk as though it is a talent not knowing that in the multitude of their words, sin is lurking.",
            "The other way tongues have been misused is by DESPISING AUTHORITY. Do you know what scriptures say about Authority and dominion?",
            "<em>Romans.13.1 - Let every soul be subject to the governing authorities. <strong>For there is no authority except from God, and the authorities that exist are appointed by God.</strong> 2 - Therefore <strong>whoever resists the authority resists the ordinance of God,</strong> and those who resist will bring judgment on themselves.</em>\"",
            "This generation despises authority. They don't fear any king. Just because they know English, they are swift to throw insults at authorities that be. You will see a young boy insulting a president three or four times as old as he, with so demeaning words.",
            "Many even think it is creativity to come up with names that undermine the worth of a throne, just because they don't agree with the person sitting on it. Unfortunately, by so doing they are bringing judgement on themselves. We are told even a foolish man is deemed wise if he keeps quiet.",
            "You that insults people in authority because you believe you're big, and it is your <em>\"freedom of speech\"</em> you are subscribing as a candidate of a dreadful judgement."
        ],
        takeaway: "<em>Jude.1.7 - ... are set forth as an example, suffering the <strong>vengeance of eternal fire.</strong> -- 8 - Likewise also these dreamers defile the flesh, <strong>reject authority, and speak evil of dignitaries.</strong></em>\" You see that those that reject authority and SPEAKS evil of dignitaries will suffer vengeance of Eternal fire. Yes, your tongue can land you in fire.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "10",
        date: "2026-03-10",
        displayDate: "March 10, 2026",
        title: "OH MY TONGUE! 10",
        paragraphs: [
            "Lying is such a lethal weapon that can lead an entire generation to damnation and the fall of mankind is that example. People's beliefs can be altered, strange cultures can be formed, dreams can be changed just by a lie.",
            "There are people worshipping strange gods because a man lied. When the LORD Jesus resurrected from the dead, the watchers of the tomb saw the stone rolled away, they experienced the earthquake, they saw the angels yet they were paid to lie that Jesus' body was stollen. Two thousand years later and genuine people of GOD believed that lie and have adamantly refused to believe in Him.",
            "There are people in prisons because a man lied. Marriages have broken because a lying tongue intervened. Brother A was going to marry the woman GOD had ordained for him, but sister C came with a lying tongue and everything scattered. People have lost jobs, contracts, deals just because of lies. Even what you heard that made you hate that person, it was a lie.",
            "How can you claim to carry the Spirit of GOD, who is the spirit of Truth and lie effortlessly to the hurt of others? Have you forgotten that the ninth commandment says we should not witness falsely against our neighbors? Well, before lying again tomorrow, please ask yourself what you'd have felt if such a lie was uttered against you.",
            "<em>\"Revelations.21.8 But the fearful, and unbelieving, and the abominable, and murderers, and whoremongers, and sorcerers, and idolaters, and all LIARS, shall have their part in the lake which burneth with fire and brimstone: which is the second death.\"</em> See where liars end. The lake of fire where the father of lies himself will end."
        ],
        takeaway: "When your tongue lands you in that lake, your cry will be; \"oh my tongue!\"",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "09",
        date: "2026-03-09",
        displayDate: "March 9, 2026",
        title: "OH MY TONGUE! 09",
        paragraphs: [
            "The other way through which the tongue has been misused is LYING. Lying refers to giving a false information intentionally so as to deceive. Many people are guilty of telling lies and infact there are others who have normalized it. This is the exact opposite of TRUTH.",
            "There is a way men want to be perceived, and there is a way they secretly live. If they are to be judged by the way they live, people's perception of them will change and so to maintain a fake reputation, they lie. Sometimes our deeds demand that we should be punished and because we fear the consequences of our misdeeds, we lie.",
            "Today, it is difficult to tell who is actually telling the truth. We have people swearing in courts holding the bible, both the defendant and the plaintiff swear that they are going to say the truth yet obviously one of them or both of them are lying.",
            "Politicians lie to get voted into power. Even some in church lie in their sermons to be perceived as people who are in great proximity with GOD. Preachers too lie with an intent to cajole people into compelled submission. Someone's husband is telling another lady how single he is just so as to fulfil his lust. Lies everywhere.",
            "What does the scriptures say? \"John.8.44 You belong to your father, the devil, and you want to carry out your father's desire. He was a murderer from the beginning, not holding to the truth, for there is no truth in him. <em>When he lies, he speaks his native language, for he is a liar and the father of lies.</em>\" (NIV). Lying is satan's tongue or language. If you lie you're speaking satans native language."
        ],
        takeaway: "This is the same language he spoke in Eden that landed man into ages of captivity and misery. Did you know that by lying, to were actually speaking the tongues of satan. Some people ask, \"how will you know someone is speaking in demonic tongues?\" Anyone lying be it in English or French or Spanish, he is speaking demonic tongues. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "08",
        date: "2026-03-08",
        displayDate: "March 8, 2026",
        title: "OH MY TONGUE! 08",
        paragraphs: [
            "We are living in days when freedom of speech as good as it is has been greatly misused. Everyone wants to talk carelessly irregardless of what they are talking about and who they are talking to or with. Not so many years ago, people were choosy of the words they could speak publicly, it's not so any more.",
            "Young people uttering despicable words which they call \"curse words\", not knowing that those words will affect them first before anyone else. With the same tongues with which we were supposed to serve GOD, now they sing songs which many regard \"modern\" and the lyrics are erotic, full of curse words.",
            "It is not obvious that we can evidently see marks of curses on the young generation? Which other generation had such a high mortality rate among the youth like our own? Sad! See what the Holy Scriptures say; <em>\"Proverbs.20.20 Whoso curseth his father or his mother, his lamp shall be put out in obscure darkness.\"</em> (KJV)",
            "This verse alone explains one of the most possible root causes of the perils faced by the youth. GOD gave you a lamp, you were supposed to be a blazing light in your generation. You were supposed to thrive on the mountains, but your tongue became your enemy. Young people no longer have any reverence for their mothers and fathers.",
            "It is not strange to see a daughter exchanging words with her mother, of course we have children rights. Sister, before you curse your mother by your speech, read the repercussions. Bro when you attack the elderly on social media, calling them names because you just disagreed with them. Those youths that wish and speak evil on the elders. See the price of your words."
        ],
        takeaway: "<em>Your lamp will be put out in obscure darkness.</em> It means, you have subscribed to a life of irrelevance and misery. It means your generation will never experience your impact and will never know you existed. By your tongue, you buried your destiny, in the day when you chose to curse/speak ill of your parents. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "07",
        date: "2026-03-07",
        displayDate: "March 7, 2026",
        title: "OH MY TONGUE! 07",
        paragraphs: [
            "Some people barely say anything good about others. Their prayers are always full of self. If an inventory of their supplications is taken, it will be found that they never prayed for GOD to give their cousin a car, to open the womb of their aunt, to give a job to their friend. Of course they pray for others, yes, they pray for witches that they should die.",
            "It is as though their tongue was banished from talking good about others. Even when they hear someone being praised, they will add a criticism. They love cursing but blessing they don't know. Unfortunately, while they continue to curse, they forget it's to their own detriment.",
            "Cursing is a wrong use of the tongue. It opposes God's work. There's a man called Baalam in the Bible, he was known for cursing and kings like Balack hired him to curse. <em>\"Genesis.27.29 ... May those who curse you be cursed and those who bless you be blessed.\"</em> (ALL) This is the danger, if you curse a child of covenant, you curse yourself in return.",
            "Some may ask, \"What if someone did you wrong, should you still speak well about him or her?\" Oh, yes you should. <em>\"Romans.12.14 Bless them which persecute you: bless, and curse not.\"</em> (KJV) Read that again. Even those that persecute you, you should bless them."
        ],
        takeaway: "LORD Jesus at the cross, though painful, He did not utter a curse but forgiveness. The Deacon Stephen, as massive stones landed on him, he didn't utter a curse. You someone mistakenly marched on your toe and as a missile poured curses on him. Oh my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "06",
        date: "2026-03-06",
        displayDate: "March 6, 2026",
        title: "OH MY TONGUE! 06",
        paragraphs: [
            "The tongue GOD gave us for the advancement of His Kingdom has been misused to the hindrance of the same agenda. There are various ways man is wrongly using the tongue, not knowing what a powerful weapon it is. Instead of creating, many are destroying just by their tongues. The tongue that was supposed to enhance communion among men has now been misused to cause such great rifts.",
            "CURSING is the first way tongues have been misused. Cursing is the act of imprecating or invoking evil upon someone. It is using words to invoke something calamitous against a fellow. There are people who knowingly or unknowingly go about using the tongues GOD gave them to curse the same people they should be communing with to advance God's Work.",
            "See the mystery. Your tongue and so your words carry power and so what you invoke is likely to happen. You send a curse that a certain brother should never prosper, yet you didn't know that he was the Joseph that was supposed to save your lineage in famine. You curse people's health, homes, businesses, yet your own blessing was tied to them.",
            "See what GOD says; <em>\"Psalms.109.17 As he loved cursing, so let it come to him; As he did not delight in blessing, so let it be far from him.\"</em> (NKJV) That there are people who love cursing and because of that, they will be custodian of curses themselves. You cannot give what you don't have and so if you love cursing, GOD will make sure you have enough curses. And because you cannot bless, GOD will remove blessings from you."
        ],
        takeaway: "Look at your life, are there more curses than blessings? Do you like to curse people or you bless them? If you talk evil of someone's marriage, your own will be bad, you wish death on a sick person, that's why everyone is now sick in your house, you wish someone should be poor and now all your family is in lack. Don't bind the devil, your cry should be, \"Oh, my tongue!\"",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "05",
        date: "2026-03-05",
        displayDate: "March 5, 2026",
        title: "OH MY TONGUE! 05",
        paragraphs: [
            "Consistent communication is a prerequisite if anything meaningful will be built. Tongues or rather words are meant to achieve this communion. When men wanted to build the tower of Babel, GOD said, what they had planned to do was unstoppable because they spoke in one tongue. However, since the intention for their pursuit was wrong, GOD had to divide their tongues. If the intention was right, then GOD would have supported their course.",
            "The adversary too knows this secret, that if men are in perpetual communion with one tongue then they're unstoppable and therefore one of the secrets the gates of hell use against the church is by causing division even the division of tongues. We have billions of Christians yet we have divided tongues, thus we can't be as strong as GOD intended.",
            "How does the devil deceive people? By his seductive whispers. That is how by his tongue he spoke through the serpent and deceived Eve. Even today the tongue of the serpent is with many men and women on the pulpit. They don't preach to inspire but to confuse. Their speech is not to edify but to build doubt."
        ],
        takeaway: "O preacher, your tongue can be a lethal weapon against the body of Christ. If you withhold your tongue, the Kingdom of God won't reach the ends of the world, yet if you misuse the tongue, you might lose many than who you won. Whose tongue are you speaking? Your tongue can build, and it can also destroy.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "04",
        date: "2026-03-04",
        displayDate: "March 4, 2026",
        title: "OH MY TONGUE! 04",
        paragraphs: [
            "Man was created in the image and likeness of GOD. Image is an exact reflection of an object. When you subject an object before a mirror, the image cannot do anything the object is not doing. The image only responds to the motions of the object. If man is the image of GOD, it means man is expected to function like GOD.",
            "During creation we see GOD communicating with certain functionaries before accomplishing certain tasks. He often said, <em>\"Let us make...\"</em>. This is a sign of an ongoing fellowship. GOD in His majesty valued communion. He did not do anything without first communicating with the personalities involved in that course.",
            "Man has been given the Kingdom mandate and if God's kingdom is established through communion, man too must commune. That is why GOD saw that <em>it's not good for man to be alone</em>. The tongue is that powerful tool that makes communion possible. When GOD wants a people to achieve greater things, He gives them one tongue.",
            "The tower of Babel was an unstoppable project until tongues were divided. The hallowed oracles teach us that <em>two are better than one</em> because while <em>one chases a thousand, two will chase ten thousand</em>, yet these <em>two cannot walk together except they be agreed</em>. That is why the LORD Jesus and the Apostles insisted that we should speak in one language, because the kingdom come agenda cannot be hindered that way."
        ],
        takeaway: "When men stop communing, when tongues are tied or when they are misused, the devil seizes that opportunity. When Adam ceased for a moment to speak with Eve, she was found communing with the serpent between those tender branches of Eden's orchard. Even this is a mystery to be continued. Oh, my tongue!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "03",
        date: "2026-03-03",
        displayDate: "March 3, 2026",
        title: "OH MY TONGUE! 03",
        paragraphs: [
            "In the previous episode, we saw that the tongue is meant to create. The term CREATE means to bring something new into existence. Again, reflecting on the account of creation, we see that there is nothing GOD created that He did not first speak it. It means, these things would not have existed if the word was not spoken.",
            "Why didn't GOD just cause everything to appear since He is omnipotent, why was it necessary for Him to speak? In the gospel according to saint John, this reality is corroborated when giving introduction to the personality called <em>the WORD.</em> \"John.1.3 All things were made and came into existence through Him; <em>and without Him was not even one thing made that has come into being.</em>\" (AMP)",
            "Without the Word, NOT EVEN ONE THING was made. This means, the existence of everything was once at the mercy of the Word. If GOD needed to unleash words for things to come into existence, how much more man? This is a mystery.",
            "Many of us are stagnant in life because even though we deeply wish that something would happen, we never speak those things we have desired into existence. Look around, everything you see came as a result of a speech, a word, yes a tongue and you have it. Even man came into existence only after GOD said, \"Let us make man...\".",
            "Some of us wish to be rich in the heart, but our tongues keep professing poverty. A sick person wishes to get well, but his tongue is that, \"I don't think I will make it\". Friends, remember, both good and bad things can be created. Some of us have unleashed wrong tongues and have created wrong circumstances around our lives. We wonder why things are the way they are, yet every other day we create those things by our words."
        ],
        takeaway: "Whatsoever you don't want to exist in your sphere, don't create it by your tongue. And whatever you have desired in your heart, that good thing, it is time to create it, you have a tongue.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "02",
        date: "2026-03-02",
        displayDate: "March 2, 2026",
        title: "OH MY TONGUE! 02",
        paragraphs: [
            "We established that a tongue refers to a language, and a language is an articulation of words. The first time words were uttered in the scriptures was by GOD. \"Genesis.1.3 And God said, Let there be light: and there was light.\" (KJV) Words were used to create. This didn't end there. Throughout the chapter, GOD released words and creation took place.",
            "The earth was void, it remained formless, and darkness defined its ambience. It remained so long as a tongue was not released. Nothing changed as long as words were lacking. The moment GOD spoke, light came out darkness. Something came out of nothing. And every other creation that took place was only as words were released.",
            "Man should remember what the bible says about him. \"1Corinthians.3.9 For we are God's fellow workers; you are God's field, you are God's building.\" (NKJV) We are fellow workers with God, meaning as God creates we are supposed to be creating too. We are His co-labourers. LORD Jesus said, \"My Father works until now, and so I work too\".",
            "If we are working with God and He deploys the tongue to create, it means He has empowered us with tongues too, to make this a possibility. Brethren, OUR TONGUES ARE POWERFUL TOOLS OF CREATION. The darkness that has enveloped your family will remain until your tongue goes to work. That darkness is not too powerful before a man who knows how to create light just by words."
        ],
        takeaway: "There are many possibilities that you can create in your life and even in your territory just by your tongue. There are many things that will remain as they are until a certain man dares to speak contrary to the status quo.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "OH MY TONGUE!",
        number: "01",
        date: "2026-03-01",
        displayDate: "March 1, 2026",
        title: "OH MY TONGUE! 01",
        paragraphs: [
            "By definition, a tongue is an organ situated in the mouth that is used for speech. A deeper meaning is, a tongue is a language, a quality of utterance that expresses the intention of the speaker. This series is focusing on the latter definition, of a tongue being a language. A language is an articulation of words for the purpose of communication. When we talk about the tongue we are talking about use of words or utterances.",
            "When a believer wants to understand the proper functioning of any privilege accorded to him or her by GOD, he or she needs to travel back to the beginning to learn the design and intention of GOD when that particular privilege was invented.",
            "Having a tongue is a privilege given to man by God, and if man doesn't know the purpose, he will keep abusing and misusing the tongue. The sad reality is that every abuse of privilege is at the expense of purpose fulfilment.",
            "Many purposes have been distorted, forfeited, destroyed, delayed, just because the tongue was misused. Governments have failed, marriages have broken, families have fought, friends have separated because the tongue was misused. What if you discover that, all the predicaments, limitations and embargoes you are facing today are a result of the tongue? Maybe you have been shadow boxing trying to guess what the problem could be, yet the tongue was the culprit."
        ],
        takeaway: "Follow Sacred Whispers in this journey as we conduct a thorough investigation on tongues. In the end, we will not only know how we misused tongues but we'll also know how to amend everything by the very tongue, by the help of GOD who gave us the tongues.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "30",
        date: "2026-02-28",
        displayDate: "February 28, 2026",
        title: "SURPRISED 30",
        paragraphs: [
            "The end of King David's life on earth was signed by a remarkable statement which said; David rested after doing the will of GOD in His generation. This implies, he came in the volumes of the book as it was written of Him and He did the will of GOD. Yes, exactly what was written concerning Him.",
            "Friends, have you ever bothered to find out was written about you? Do you know your ordination preceded your birth? Just as GOD spoke with Jeremiah the prophet that He knew Him even before He was formed in his mother's womb and had ordained him a prophet unto the nations. See, Jeremiah didn't try to figure out what was fancy in his generation for him to pursue, it was already determined even before he arrived.",
            "Many will stand before GOD and will be surprised that they played a very different script from the one it was written concerning them. They followed trends not knowing that for them, the spirit of Elijah was upon them. That while others are putting on seamless garments, eating delicacies in the palace, their own abode was in the wilderness, clothed in that ancient camel skin and feeding on locust and honey.",
            "You are copying men of GOD because you thought ministry is glamourous, meanwhile it was written you will spend your days as Epaphras in intercessions that were supposed to birth revivals. You'll be surprised to see how many revivals failed because you refused to live by what was written concerning you.",
            "You were sent a healer and a miracle worker unfortunately you so much assimilated with the faithless that you ended an enemy of what you were called into. In eternity you'll be shocked to see what God had planned to do through your hands which never happened because of your veiled religious mind."
        ],
        takeaway: "Many presidents, queens, business owners, prophets, apostles, men of influence who NEVER became, will be surprised to see what monuments they were supposed to be according to the will of GOD which they forfeited on platforms of unbelief, compromise and spiritual laxity. Sacred Whispers ends this Epistle with a cry, DON'T WAIT TO BE SURPRISED WHEN ALL IS SAID AND DONE!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "29",
        date: "2026-02-27",
        displayDate: "February 27, 2026",
        title: "SURPRISED 29",
        paragraphs: [
            "We are sojourners on the face of the earth, a pilgrimage heading to a hopeful eternity. Surprise awaits them that have incessantly denied existence of heaven and hell because the realities of these two abodes in eternity don't depend on our compliance or denial. Whether one believes they are there or not, he will inevitably end in one.",
            "The rich man and Lazarus lived on earth in the same dispensation. Their realities on earth were very different. One could say, the rich man experienced heaven on earth while the poor man experienced hell on earth. Unfortunately for the rich man, our days on earth are very transient and our lives are only but a handful of breath. Fortunately for Lazarus, the days in heaven are without number, they are without an end. When the rich man found himself in hell, he was surprised.",
            "The sin of the rich man was not being rich, being rich is a blessing. His sin was that he saw the Lord Jesus (in Lazarus) sick and was not moved, naked and never clothed him, hungry and never fed him. The LORD Jesus says, those that saw their brothers in plight and remained indifferent will be counted among the goats whose eternity is in the regrettable destination.",
            "Surprise awaits many that thought going to church would take them to heaven, yet while in church they never shared the burdens of others. Maybe you believe preaching powerfully will secure a slot in heaven, perhaps you have even banked on your prayer life. Yet here is a surprise that will meet many, that all these things were only good as we loved our brothers enough to share with them what GOD gave us.",
            "\"LORD, I prayed and fasted. I waited in your presence every day,\" then the surprising response will thunder, \"You claimed to love me who you couldn't see and yet hated your brother that you could see. You can't love me if you don't love your brothers. You never loved Me!\""
        ],
        takeaway: "Here is a sacred whisper; henceforth, see your brethren as the LORD Jesus. Before you fight him, before you lie to her, before you break his heart, before you slander her, ask yourself, \"Would I have done this to the LORD Jesus?\" If you ignore loving your neighbors as yourself, say hi to that rich man when you meet. Our prayer is none of us will be surprised!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "28",
        date: "2026-02-26",
        displayDate: "February 26, 2026",
        title: "SURPRISED 28",
        paragraphs: [
            "When the prophet John was carried into the spirit and was shown the revelations of the hereafter, he saw some things of concern. \"Revelations.7.9 <strong>After this I beheld, and, lo, a great multitude, which no man could number, of all nations, and kindreds, and people, and tongues, stood before the throne, and before the Lamb, clothed with white robes, and palms in their hands;\"</strong> (KJV)",
            "These were in heaven yet no mention of age. It means both those regarded young and those regarded old will likewise go to heaven if indeed they shall be found in Christ. So, there are young men who though died young of age had decided to live their lives for Christ, that is why they're seen in heaven. Friend can you be found there? If you think you're too young to serve God, it's as good as saying you're too young for heaven.",
            "The visions didn't end there. He saw another fearful and dreadful thing. \"Revelations.20.12 - <em>And I saw the dead, small and great, stand before God; and the books were opened: and another book was opened, which is the book of life: and the dead were judged out of those things which were written in the books, according to their works. 15 - <strong>And whosoever was not found written in the book of life was cast into the lake of fire.\"</strong></em>",
            "Both small and great shall stand before GOD and everyone was judged according to their works. I thought only the old should be judged because they had much time, right? No, you're wrong. With GOD there's no partiality. He went on to say WHOSOEVER was not found in the book of life was cast into the lake of fire. I thought he would say whosoever among those that lived to be hundred years old, but whosoever means of all ages.",
            "As the curtains are drawn on this subject of age and destiny, listen to the sacred whispers which echo from eternity saying to the young, \"do not say, I am young, for you shall go where I have sent you.\" And to the old You're not too old to serve God, he says in Joel, \"I will pour my spirit upon ALL flesh... and old men will dream dreams\". GOD still has work for you."
        ],
        takeaway: "Do not waste your days only to be surprised at the gates of eternity.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "27",
        date: "2026-02-25",
        displayDate: "February 25, 2026",
        title: "SURPRISED 27",
        paragraphs: [
            "Let's take a snapshot of the Lord's childhood when He walked the earth. When He was twelve years old we saw that He already has a zeal for GOD that He didn't want to get out of the sanctuary. Not only that, He had equipped Himself insomuch so that the priests marvelled at the wisdom He exuded.",
            "When His parents found Him after searching for Him three days, He told them, \"Didn't you know I must be around my Father's business?\". He was not yet a teenager, yet He was aware and acquitted with His purpose.",
            "In my generation a brother twice that age is begged to attend church service and throughout he will be looking for when it will end, yes, he believes he is young. While Christ Jesus our focus mastered scriptures by twelve, at seventeen someone knows only one verse from such a voluminous book, and she says she's young. What if we take a census of people that are fast aging without any clue of their purposes. If we are exactly the opposite of Christ, how then can we be His followers?",
            "When Christ comes and we stand before GOD, that is when we will know our real ages, and many will be surprised. \"Jeremiaj.1.6 - Then said I, Ah, Lord GOD! behold, I cannot speak: for I am a child. 7 - But the LORD said unto me, <strong>Say not, I am a child:</strong> for thou shalt go to all that I shall send thee, and whatsoever I command thee thou shalt speak.\"",
            "This is what the LORD is saying to many, \"say not I am a child, say not I am young\". At twelve Jesus was already an ancient in the Spirit. See, you are as ancient to the degree of your interactions with the Ancient of days and as old as the spirits you have fraternized with. Some young people are already ancients in immorality. You find a seventeen year old who has had four heartbreaks and you call her young? You will be surprised!"
        ],
        takeaway: "Awake o thou that sleepest, lest you be sore surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "26",
        date: "2026-02-24",
        displayDate: "February 24, 2026",
        title: "SURPRISED 26",
        paragraphs: [
            "The day of ones birth can be predicted since everyone can see the altered physique of the expectant mother. They prepare for the hospital where the child would be delivered. Clothes and other accessories are bought before hand preparing the arrival of the baby. What name to give him or her is also discussed ahead of time. The day of exit from this realm is not so. Many times when that day comes, many are surprised, because none expected.",
            "These days it is seldom to scroll through social media and not see a condolence post. The deceased are toddlers, young adults, youth and the elderly. This means death does not come after age. It can meet anyone at any time.",
            "When my generation says they are too young to serve God at twenty and therefore postpone salvation to forty, we wonder who gave them confidence that they'd live up to even tomorrow. Where is the confidence that Christ will not return before that imaginary future time you've set for your salvation? Many will be surprised. When the end comes suddenly, you'll remember the altar calls you ignored planning to respond to the next.",
            "King David once cried to GOD that He would teach him to number his days. So we understand that just as David had \"his\" own number of days, so did GOD assign to every life a certain number of days within which they ought to have accomplished their earthly mission. Our generation compares themselves with their grandfathers who received Jesus in old age, not knowing that the number of their days might have been different to the number of days given to them."
        ],
        takeaway: "If LORD Jesus was waiting to start His mission at forty like Moses, then He would have missed it because unlike Moses who lived to be a hundred and twenty years, the days of Jesus' life were only thirty three years. If you think you are too young, think again, lest you be surprised when heaven demands you home even before you even began to live. You will be surprised!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "25",
        date: "2026-02-23",
        displayDate: "February 23, 2026",
        title: "SURPRISED 25",
        paragraphs: [
            "As we continue to envision the end of this age when the LORD Jesus shall return, our focus is on the credentials of men and women that will inherit the Kingdom of God. Yes, because we don't want to build castles in the air only for the day to come and leave us surprised. The exit from this time should be that; when the saints go marching in to the great and glorious beyond with Christ, we shall likewise be numbered.",
            "Is age a factor? Is age an advantage or is it an impediment? There has been a deception for ages that some people have unfortunately subscribed to. The deception that salvation is only viable at a certain age, and so, men continue to waste away the early days of their lives with a false hope that they are YOUNG.",
            "Young people fail to understand the meaning of young, and so they waste away time on irresponsible behavior, unproductive pursuits and ensnaring habits. Who told this generation that young means pleasure? According to scriptures, a young person refers to the strongest human with capacity to bear yokes. The prophet cried in Lamentations that it is good for a man to bear his yoke when he's young.",
            "Unfortunately we spend our productive years in unproductive things and then we return with the salvage value of our destinies in the unproductive years when we've been spent, and struggle to be productive. Young man, you'll not be young forever. YOUNG doesn't mean you have time, it means you have strength to fulfil destiny in time."
        ],
        takeaway: "The preacher says, remember GOD in the days of thy youth before evil days come when you shall say, you find no pleasure in them. O friend, you that is wasting your youth will wake up one day and desire to do that which GOD ordained you for, so that you can secure a slot in His Kingdom, but you'll be surprised, even so, flabbergasted, that you can no longer fulfil your assignment.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "24",
        date: "2026-02-22",
        displayDate: "February 22, 2026",
        title: "SURPRISED 24",
        paragraphs: [
            "Friend, have you been on an errand before by your master to do something and it proved futile or scarcely achievable, then when you brought feedback to him he showed you how simple it was to accomplish it? Have you done something before with all joy and when you presented it, the person you thought would appreciate, was displeased? These are the results of practicing Vain Religion.",
            "The LORD Jesus began to rebuke the Pharisees how they often ladened men with heavy burdens that even themselves couldn't bear. That's vain religion. They piled traditions of men on people about things that didn't have weight before God and left out weightier issues of the Kingdom.",
            "They fasted and forgot to show mercy. They washed hands often and their hearts remained lofty. They gave tithe and refused the tenets of justice. They boasted about how they gave alms and yet they didn't honor their fathers and mothers. Such is vain religion. Leaving the commandments of God to pursue their traditions believing that in them GOD will be pleased.",
            "This is what Apostle James concludes on pure religion; \"James.1.27 Pure and undefiled religion before God and the Father is this: to visit orphans and widows in their trouble, and to keep oneself unspotted from the world.\" (NKJV) Are these things heavy? But most of us prefer to fast for hundred days and still be indifferent to the vulnerable. We are known for service in the sanctuary yet worldly in every other fashion."
        ],
        takeaway: "In summary, Pure religion is love for men and love for GOD. All the things we are doing to please GOD, when we get to Him we'll be surprised!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "23",
        date: "2026-02-21",
        displayDate: "February 21, 2026",
        title: "SURPRISED 23",
        paragraphs: [
            "On this particular episode, our purpose is to uncover VAIN religion and discover PURE religion. The end of this discourse is so that believers will be enlightened to practice their faith according to God's prescription and that they'll not be surprised when they reach the realm yonder and see that they pursued hot air.",
            "According to the Lord's Apostle James; \"James.1.26 If any man among you seem to be religious, and bridleth not his tongue, but deceiveth his own heart, this man's religion is vain. (KJV)\" That one of the most vital determinant of ones religion is his or her speech. The speech of a man if careless, if vulgar, if uncouth, then his religion is Vain.",
            "Have you been to churches and hear gossips in the choir, backbiting among the clergy, lies in the administration and flatters among the worshippers? Meanwhile on registry forms when asked Religion they write, \"Christianity\" when heaven expects them to write, \"Vain\". Words are not to be carelessly applied, because as GOD used the Word to create, so words still convey life and death.",
            "The scriptures continue to say in Proverbs that where much talk is, transgressions will not lack and also that, out of the abundance of the heart the mouth speaks. Scan through the words of a man and see whether they are pure or vain. If the tongue is not bridled, there's no need to check your dress code before we know your religion."
        ],
        takeaway: "Men that have not subjugated their tongues, they speak anyhow against the authorities, they confront dignitaries with contempt, on every post that they don't even understand, you'll see their comments, they talk evil of spiritual realities they don't understand and just because they go to church and have mastered the Lord's prayer, they believe they are in the true Religion. They will be surprised!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "22",
        date: "2026-02-20",
        displayDate: "February 20, 2026",
        title: "SURPRISED 22",
        paragraphs: [
            "Religion is the way in which believers practice their faith to whichever deity they pay allegiance to. A man devout in following the practices of his faith is called religious. There is no believer that cannot be religious, however, there are religious men who are not believing and have fallen out of faith.",
            "For a long time there has been contention about what true religion is. Debates upon debates have been held yet questions don't cease. Sacred Whispers discovers that the contention will not cease because the meaning of religion has long been forgotten or misinterpreted. We keep comparing different \"sects\" of certain \"faithfuls\" and not the \"practice\" of \"faith\". This is to say two people can be Christians yet have different religions.",
            "Many will be surprised that true religion is not determined by accuracy of historical evidences. There are people that think a true religion is one whose writings are so consistent. These are only indicators of a path but are not the steps of faith to get to the destination.",
            "There are only two religions namely, VAIN RELIGION and PURE RELIGION. The former is false, the latter is true. One can be a Christian and yet his religion be vain, while another be a Christian and his religion Pure. Of course, to get to heaven, believing in Christ Jesus is a <em>condicio sine qua non</em>. Yet it's possible for one to believe and continue practicing Vain Religion."
        ],
        takeaway: "When we learn how obvious, and light Pure Religion was, and how we burdened ourselves with vain religion, then many will be surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "21",
        date: "2026-02-19",
        displayDate: "February 19, 2026",
        title: "SURPRISED 21",
        paragraphs: [
            "There are thousands of denominations over the world and each of them have devout followers. This is helpful because many souls have been reached and ministered to easily from the localities of these denominations. However, it becomes an issue of concern when every denomination wants to come up with a doctrine that contradicts the other thus creating divisions in the body of Christ.",
            "Many times reading through the scriptures, we see the simplicity of the gospel, yet we are now faced with the complexity of its application. Every issue is plainly laid out in the scriptures which when followed to the latter contentions could be avoided, nevertheless, let it be known that Christ Jesus never made any denomination and neither did he pioneer a religion. He brought a Kingdom.",
            "There is no single denomination on earth that makes up the church. There's no denomination that has the monopoly rights of being the body of Christ as many think. There are some denominations that have indoctrinated their members to believe they are more Christian than people from other denominations, you'll be surprised.",
            "When the LORD returns, He is not coming for any denomination, He is coming for His Church. And the church of GOD is everyone that shall be found ready and clothed in holy garments. Catholics, Anglicans, Adventists, Pentecostals and Evangelicals who are ready go with Christ."
        ],
        takeaway: "Do not be deceived that only your denomination will be taken, it is not the way to heaven only JESUS is. That you kept a certain ritual and others didn't, let it not puff you up that you have more access to the grace of God than them. You whose loyalty to your denomination is stronger than your devotion to GOD, YOU'LL BE SURPRISED!",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "20",
        date: "2026-02-18",
        displayDate: "February 18, 2026",
        title: "SURPRISED 20",
        paragraphs: [
            "The Rapture comes and it will come with its own surprises. In our generation it is not easy to predict who will be caught up into the clouds and who will not. We have mastered the art of deception, and so the saying is true that we have become as white washed sepulchres. Very attractive from the outlook but within are rotten bones.",
            "We have known how to live double lives at a time. There's how men know us and there's how GOD knows us. There's who we are in public, and there's who we are in the secret. Even preachers, there is who we are on the pulpit and there's who we are backstage. We have a reputation of being alive before the eyes of men, but heaven completed our eulogies.",
            "Hey, settling in a certain corner of iniquity is a bad place to be brother. Have you forgotten that GOD cannot be mocked? Have you easily forgotten that when you close your door, even man remains outside and only the spirit of God accompanies you? When you tiptoe at night Sister, your parents cannot see, but how do you suppose that the light who sees in darkness cannot see?",
            "He is the GOD that gives hearing ears and seeing eyes, how then do we think Himself does not see our secret engagements and hear our vile utterances behind the veils? For every man sitting on the pews to those navigating the altar area, from loudest preachers to the most silent church goers, the Rapture is for your secret life.",
            "When some Bishops will be left, when some Apostles and Prophets will be left behind, when the renown music ministers will be left, I mean, when your spiritual mentors will be left behind, then you'll know that He is GOD who sees in the secret. Many will be surprised when the unlikely, unlovable, unknown men will be the ones to meet the Master."
        ],
        takeaway: "Servant of GOD, be secretly real so that when Christ comes your followers will know you knew Him, else they'll be surprised if they go and leave you.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "19",
        date: "2026-02-17",
        displayDate: "February 17, 2026",
        title: "SURPRISED 19",
        paragraphs: [
            "How can one arrive at a destination without knowing the route to take? In the journey to eternity there are many routes yet there's only ONE route that leads to the Kingdom of heaven. That route is called \"The Way\", all other routes lead to questionable eternity. And \"The Way\" happens to be a personality; Jesus Christ the Righteous.",
            "There are men who don't believe that The Way can be this simple, and so they try to invent their own ways. Unfortunately for them, there is no short cut to the Father except through the Son. Many are striving to be GOOD and they believe they will get to heaven because they were good.",
            "Jesus Christ who is the Son of GOD and came from GOD walked this earth as a man and in one of those days, someone called Him, \"good teacher\". The LORD refused to be called \"Good\", yet He was sinless, He did the most spectacular philanthropic works, yet refused to be called Good. No unrighteousness was found in Him, yet he refused to be called Good. Wait, what then is goodness?",
            "Jesus knew the goodness of God the Father because He came from Him and is one with Him. He was telling men, \"If you see GOD, then you'll know you don't know what it means to be good. If you have a glimpse of GOD then everything you have done in time cannot come close to a threshold of what GOD considers good\"."
        ],
        takeaway: "Oh friend, you that has rejected Jesus and thinks you'll get to heaven because you were \"good\", you'll be greatly surprised that what you regarded good, before God was nothing. No man, not one will stand before God and say, \"I was good\". You will be surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "18",
        date: "2026-02-16",
        displayDate: "February 16, 2026",
        title: "SURPRISED 18",
        paragraphs: [
            "GOD in His mercy considered that man can do nothing in his own accord to enter the Kingdom of heaven. So, He sent His Son Jesus Christ, who is THE WAY, the truth and the life and without Him no one can get to the Father. Man now has access to the Father by the Lord Jesus.",
            "Unfortunately, there are people who have rejected this way. They say they will earn their way to heaven by themselves. While GOD in Christ died in their place to pay the penalty for their sins so that they can be forgiven, they reject this forgiveness. Now they believe they can earn God's forgiveness in their own way by doing certain rituals.",
            "Trying to get to GOD without believing in the LORD Jesus is like using a car to reach an island in the middle of the Pacific ocean just because you don't like ships. You'll drown. Trying to earn forgiveness by different rituals too is like trying to pay a debt which has already been paid for, just because you don't like the one that paid, and yet you can't pay for it in your entire livelihood.",
            "On that day you'll be surprised that there's only one way to GOD and not many as you were deceived. You will be surprised that the wages of your sins was paid in full and all you needed was to believe and not the endless unfruitful rituals."
        ],
        takeaway: "Believe the LORD Jesus and accept His sacrifice for you, lest you be surprised when it's already late.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "17",
        date: "2026-02-15",
        displayDate: "February 15, 2026",
        title: "SURPRISED 17",
        paragraphs: [
            "The LORD Jesus in one of His Kingdom sermons said, \"Who then is a faithful and wise servant, whom his master made ruler over his household, to give them food in due season? Blessed is that servant whom his master, when he comes, will find so doing.\"",
            "Here is a master putting His household in the custody of a servant and the only assignment is to give them food in due season. There's a promise that the master will surely return to see His household. He says, the faithfulness of His servant will be proved if at His return He'll be found doing what he was left to do.",
            "This refers to Shepherds under whom the LORD has put His flock. They are supposed to feed and nourish them with pure word of GOD so that at His return, they'll be found grounded in truth and in faith. The LORD however continues to say, some shepherds will prove unfaithful;",
            "\"But if that evil servant says in his heart, \"My master is delaying his coming,' and begins to beat his fellow servants, and to eat and drink with the drunkards, the master of that servant will come on a day when he is not looking for him and at an hour that he is not aware of,\"",
            "Now instead of the Word, we are doing comedy in church. Sermons are manufactured to suit the appetites of the shepherd. We have turned the household of Jesus to our personal followers to protect us and defend us, yet they are void of the Word. Pastors disagree and their members arise from each side to contend for the supremacy of their papas.",
            "The flock is malnourished, the shepherds are tired of feeding them. The household is having kwashiorkor, because they're fed with imbalanced diet. The shepherd is concerned about projects more than souls. Oh Shepherd, your Master returns at the hour you don't expect."
        ],
        takeaway: "You thought He delayed and you left feeding His household. When He returns, you'll want to run and bring the right food but it'll be late. You'll be surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "16",
        date: "2026-02-13",
        displayDate: "February 13, 2026",
        title: "SURPRISED 16",
        paragraphs: [
            "The preacher in Ecclesiastes reveals to us that there is nothing new under the earth. Everything we experience today is not new, there are people who have experienced it before. It is also so as regards trials and temptations.",
            "Apostle Peter says that whatever hardships we face are the same our brethren over the world are going through. Apostle Paul corroborates this reality when he says that there is no temptation unto man that is not common to men, but that with every temptation GOD has provided an escape route.",
            "This is to simply mean, we have no excuse for compromise. I know a brother thinks he will tell GOD that he fornicated because of pressure. That's when GOD will present Joseph who went through more pressure and didn't bow.",
            "Another will say he bowed to idols and denied Jesus because he was coerced, then GOD will bring Shadrack, Meshach and Abednego who stood before a furnace, were thrown into it but never denied the LORD.",
            "Sister, you think lack is enough excuse to live recklessly in immorality? Wait on the great day when GOD will present many women that lacked more than you yet they remained true to GOD. You believe societal pressure is enough reason to bend your morals? Lot will be there to testify against you, that he lived among unrighteous people and yet didn't bow."
        ],
        takeaway: "You will be so surprised that there's a cloud of witnesses who conquered what you allowed to conquer you. Oh, you'll be surprised that you have no excuse.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "15",
        date: "2026-02-12",
        displayDate: "February 12, 2026",
        title: "SURPRISED 15",
        paragraphs: [
            "The name Christian connotes that everyone that bears the name should be Christ like. Jesus Christ is the pattern that we should observe daily and strive to align with. He is the standard all of us should be aiming at. No one else should be our standard except they too have met up with the standard of Christ.",
            "It is an anomaly to be comfortable when we are far from the image of Christ. Today we have made men our benchmarking avenues. What we don't know is that on the day of judgement, we will not be judged based on what someone else said or did, but based on what the ultimate standard is, as set by GOD Himself.",
            "Being aware of the course outline, the content and it's scope, a test is put before you expecting that you'll respond to the questions drawing answers from what you learnt in the course. So if you decide to copy a friend, you're in trouble because his own results too are at the mercy of the marking scheme drawn from the same course content.",
            "When marking your paper, the examiner won't refer to your friend's paper but to the marking scheme. The best you can get is what your friend got and so if he failed you automatically failed. This is the tragedy of many Christians. We have left the LORD Jesus and we are looking up to fellow fallible men.",
            "You love your pastor, yet you'll be surprised, he's not the standard of heaven. That prophet you so much honor is not the standard. You'll be surprised on that day that the men you looked up to and copied in many things, may be on their way to the gloomy darkness where there is weeping and gnashing of teeth."
        ],
        takeaway: "Men who attained to the standard of Christ are called the cloud of witnesses.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "14",
        date: "2026-02-11",
        displayDate: "February 11, 2026",
        title: "SURPRISED 14",
        paragraphs: [
            "Man doesn't really hate to fail, he only hates to fail alone. If he failed and his friend didn't, then he'll feel the pain of failing, but if they both failed, they will embrace each other and the failure won't sustain as much impact. Often in school we only thought we failed a test when someone else did better than us.",
            "Believers have carried this mentality into their journey of salvation. Every single day, they are comparing themselves with the status quo. The only reason why brother A is tolerating compromise is because \"no one is perfect\" he says. Sister B is careless with her body and her own reason is that every other girl is doing the same.",
            "There is a preacher now sleeping around with various ladies illicitly and his own reason is that, there are others doing the same. There's also another defrauding people, merchandising the anointing and they say they've seen someone else somewhere doing the same.",
            "When the LORD reveals to you what the standard is, you'll be surprised. GOD has a company of men of like passion who walked the earth like us, were tempted in every way like us, persecuted, pressured and yet didn't give in. They are called the cloud of witnesses."
        ],
        takeaway: "Sacred Whispers will unveil to us the mystery of the cloud of witnesses in the next episode. Meanwhile, when the LORD shall reveal to you the men and women that overcame the thing that overcame you, you'll be surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "12",
        date: "2026-02-10",
        displayDate: "February 10, 2026",
        title: "SURPRISED 12",
        paragraphs: [
            "Because of our itchy ears we gathered for ourselves teachers who would speak to us only what we want to hear. Teachers that don't speak from GOD but from perception of the congregation's mood. They are not servants of GOD but our servants because they only teach to please us and they're afraid of offending us.",
            "Somehow, we know the truth but we want someone to pacify us with lies. We make everyone that confronts our lusts to become our enemy. We love sermons that tell us grace is a ticket to continue in sin. That no matter how much we indulge in iniquity, as long as we are believers then we are going to heaven.",
            "We want to hear that every man has a weakness and so we call sin, \"weakness\". Most of us are now very comfortable in iniquity because the teachers we gathered for ourselves have done a great job to throw us into delusion.",
            "When the LORD appears then we will be surprised that His standard never changed. Many will be surprised that the false hope we gave each other in various areas of our own compromises did not change God's intergrity to His word."
        ],
        takeaway: "God will not make His Word void and of no effect just because you have refused to accept the truth which would have set you free. Many will be surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "11",
        date: "2026-02-09",
        displayDate: "February 9, 2026",
        title: "SURPRISED 11",
        paragraphs: [
            "Even as the events of the second coming of Christ will be unfolding before the eyes of everyone, reality will dawn on many. \"So it was all about love?\" Many will be surprised. They will now be seeing the truth they refused, the love they rejected, the grace they frustrated, right before them, unfortunately they will not be able to atleast touch it again.",
            "When pastors cried in churches and crusades making altar calls, many said they were after money and so rejected them. On that day they will know that it is GOD who was sending men to have them saved. They will be surprised that it was never about money but just love.",
            "When the end of the world was preached, they said it was mere intimidations. When holiness was ministered, they said ministers are judgemental. They hated Christ and persecuted His people, thinking He was after an earthly kingdom. But soon they'll be surprised that the teachings, rebukes, and instructions were all God's love language.",
            "When they see from afar the groom whose proposal they rejected and the love in His eyes, they'll be surprised. When He came knocking on the door of their hearts, they said the LORD is after \"brainwashing\" and controlling them, but on that day, they will see as in a movie how Christ will receive His bride in unexplainable love, oh, they'll be surprised."
        ],
        takeaway: "GOD loves mankind. You better accept His love now than to desire it when you can't have it. You'll be surprised that all the fables against Christ were nothing more than a hoax.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "10",
        date: "2026-02-08",
        displayDate: "February 8, 2026",
        title: "SURPRISED 10",
        paragraphs: [
            "Have we forgotten that the LORD wants to present us to Himself perfect and without blemish? Take a snapshot of your life. How stubborn, rebellious, inconsistent and slow of understanding you've been. If it was given you to make someone like you perfect, do you believe it would be attainable? If yes, how long would it have taken?",
            "If it's difficult to perfect one soul, how about the billions? That is what the LORD Jesus Christ through the Holy Spirit is working towards. To have a Holy Church, yes, the perfect bride. Just look how much you've troubled Him. For ten years you're falling into the mud and crying for cleansing again and again, yet He's still hearing and accepting you.",
            "Unfortunately, the same unprepared bride is complaining that the Bride groom's return is taking too long. Now she has began playing harlotry with strange suitors. She's known in the streets, mountains and forests for her wanton prostitution. Her excuse is, \"The groom has delayed\"."
        ],
        takeaway: "O bride of Christ, if He came today, would you go with Him or He won't recognize you? He only recognizes the pure, blameless and the Holy whom He has prepared Himself. Before you claim He's late, look at yourself and know that it's because of you that He delayed. If He came you'd perish. Prepare lest you be surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "09",
        date: "2026-02-07",
        displayDate: "February 7, 2026",
        title: "SURPRISED 09",
        paragraphs: [
            "When the bride awaits her bridegroom, she keeps adorning herself. She stays before the mirror and everyone around her wants to attain perfection. She wants every strand of her hair to be in it's place and her face without any blemish.",
            "Her gown as white as snow, she holds it up lest its helm touches the dust of the ground. Everything is handled with much care to attain excellence, not for the attendants but for the bridegroom. Everyone that has seen her before can attest that on that wedding day, she was a new creature.",
            "The LORD Jesus Christ is our groom. He came, paid the bride price. He paid a kind of dowry no one in history has ever paid nor will ever pay. He went to His Father to prepare a place for His bride and He promised to come back. Wait! With the kind of dowry paid, how do you think He won't return? I'll tell you why He hasn't returned. He has peeped from afar and the bride is still not ready.",
            "The bride busy arguing whether bathing daily is right. She is asking whether dancing with the swine has any repercussions. Her body is out of shape but she says no one should judge her. Her clothes are indecent and she claims, having a new garment is impossible. So even though alarms have been sent to her that the groom is near, she remains adamantly indifferent."
        ],
        takeaway: "O bride of Christ, you'll be surprised when He comes at the time of your unpreparedness.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "08",
        date: "2026-02-06",
        displayDate: "February 6, 2026",
        title: "SURPRISED 08",
        paragraphs: [
            "The \"last minute syndrome\" is an ailment plaguing many people across continents and different races. Men are always postponing what they ought to do now for a later unknown future which never seems to come. This is true to many intending believers and also those who are already believers.",
            "Find a man at fifteen years old, he has been made to believe he's too young to have a robust relationship with GOD. There's a lady at twenty two, who doesn't want to hear the gospel. Her pride is that she's in her prime and believes after she's been spent up in pleasures, she'll now come to Jesus. What they don't know they are active subscribers of surprises.",
            "Ask that brother why he doesn't have a prayer life since he received Christ five years ago and he'll tell you, he is planning to start after his second degree. There's no need to ask that sister too why she's not responding to the prophecy on her life, because obviously she's pursuing family and financial independence first. All these are various ways to arrive at the same destination called SURPRISE.",
            "Remember the ten virgins that waited for the groom? Some believers are the five wise while others are the five fools even though we all carry the same title _ Virgins. We are waiting to hear the trumpet before we buy oil? So sad. Unfortunately, when the bride groom comes, he only enters the feast with the prepared, who have extra oil."
        ],
        takeaway: "When the LORD comes, and we try to enter the feast in the last minute, see the heartbreaking statement he'll say, \"Depart, I knew you not.\" Many that have joined the foolish \"last minute\" virgins, will be really surprised when they're left.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "07",
        date: "2026-02-05",
        displayDate: "February 5, 2026",
        title: "SURPRISED 07",
        paragraphs: [
            "The visions of that great day continue to be vivid. The clearer the vision, the louder the cry, \"Let not this day catch you by surprise\". Don't live to narrate, rather be part of that envoy. That when the saints go marching in, we will be among the number.",
            "I know you were taught that the rich will not enter the kingdom of heaven. You heard that sermon from a struggling brother who secretly desired riches but never knew how to harness it. Some of us have been told poverty is sin and that the poor are sinners. A sermon by a preacher whose god is mammon.",
            "On that day, when both the rich and the poor will ascend, while other rich and poor will be left behind, many will be surprised. It will be known that the king and the peasant have one GOD, the Master of them all. He is the GOD of no partiality. There's no respect of persons with Him.",
            "The rich who refused to invest in Zion with all their abundance and influence amongst the mortals will be left behind, a clear sign they were renown amongst men but obscured amongst Spirits. The poor who rejected the LORD Jesus, with all their struggles will be left behind, they won't go because of pity."
        ],
        takeaway: "On that day both the haves and have nots will experience the same thing, namely SURPRISE.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "06",
        date: "2026-02-04",
        displayDate: "February 4, 2026",
        title: "SURPRISED 06",
        paragraphs: [
            "While the LORD is yet in the clouds, the earth will quake. There will be eruptions, not a volcanic activity, but the first resurrection, not of hot lava, but of the dead in Christ who will rise up first. The generals that were martyred and the world rejoiced, they will rise again in the resurrection morning, and many will be surprised.",
            "Weeding and sifting will begin. We saw the brother committed to the work of GOD, and we mocked him because he didn't seem to be financially stable. We mocked them saying, \"after night vigils, he's going back to poverty, why pray like this.\" When they set out to evangelize, we said they were wasting away. We didn't know these were investments.",
            "While Christ will gloriously be waiting in the clouds, separations will begin. Surely it will be said, \"GOD knows them that are His\". Wheat will be separated from tares. This will not be based on affluence, influence or prominence, but on preparedness.",
            "When your primitive sister will be ascending to meet the Master, and you remain with the \"big boys\", you'll be surprised. When the desperate prayer warrior will be ascending, and you remain with your merchandise, you'll be surprised. When that man you nicknamed church rat will be ascending, you with your \"wisdom\" will be surprised."
        ],
        takeaway: "Ooh, one will be taken, another will be left. Everyone left will really be surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "05",
        date: "2026-02-03",
        displayDate: "February 3, 2026",
        title: "SURPRISED 05",
        paragraphs: [
            "We are at the bus station and we see one old man with an ancient sound system crying, \"<em>Prepare for the coming of the LORD</em>\". We sit in the vehicle about to take of, another man enters with a bible crying, \"<em>blessed are the pure at heart for they shall see GOD</em>\".",
            "At every stop where there's market day, we see podiums mounted and crusades holding. Men of GOD roaring with passion on the altar with their interpreters. That Incase we don't understand the common language then we can understand the local dialect. And the cry is the same, \"<em>Repent of your sins for the day of the LORD is nigh</em>\".",
            "We try to distract ourselves with our phones and while watching reels, one Apostle just appears and says, \"<em>Without Holiness shall no man see GOD,</em>\" you decide to enjoy people's status updates the you meet a Sacred Whispers writing by your friend saying, \"<em>The day of the LORD cometh as a thief in the night. At the time you least expect, the Master will return</em>.\"",
            "Unfortunately after stumbling upon all these messages, man continues to live haphazardly, waiting to be wowed by the consequence of unpreparedness.",
            "When the LORD shall appear in the clouds, all these efforts to prepare you that you took for granted, will play on repeat, in your soul."
        ],
        takeaway: "You will be surprised and not only you but many will be surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "04",
        date: "2026-02-02",
        displayDate: "February 2, 2026",
        title: "SURPRISED 04",
        paragraphs: [
            "There are sects that believe creation is a result of some atomic structural bonding. They say, man is a function chemical reactions. Their goal is to discredit the fact of God's existence. They have derived theories and fables trying to prove that everything came from nothing without a Creator.",
            "There are others that reject the LORD Jesus Christ. Despite all the evidences; historical, archaeological and testaments of witnesses, they refuse to acknowledge Him as LORD. At the time when all He said would be done in His name are being done.",
            "The sick are healed in His name, devils are driven out in His name, signs and wonders are wrought in His name and after all these some people still find explanations to make Him another mere figure that existed.",
            "There's one thing He told His disciples, yes, that He will come back again. Surely, Jesus will come back again and when every eye shall see Him, they'll be surprised.",
            "When He will be riding majestically on the clouds with thousands of His angels, with so much glory, many will be speechless. Knees will give way, tears will flow like rivers and the wise will call themselves foolish."
        ],
        takeaway: "When the LORD appears in the clouds, many will be surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "03",
        date: "2026-01-31",
        displayDate: "January 31, 2026",
        title: "SURPRISED 03",
        paragraphs: [
            "Remember the words of the LORD Jesus Christ and think through, which one of them ever fell to the ground?",
            "He fulfilled all previous prophecies, He told His disciples that He would be betrayed, condemned, crucified, that three days like Jonah He would be in the belly of the earth and that He would resurrect. I remember Him saying to various audiences that they would see Him ascend where He was before, yes, to heaven with the Father.",
            "All these things happened with precision and at every point men were surprised. Not because they were not aware, but because they refused to believe and prepare. You know what else He spoke about? The signs of the end time.",
            "The famines, disasters, wars, rumors of war, iniquities in strange versions, betrayals, murders and so many. All these things were prophesied that they would happen as the end draws nigh."
        ],
        takeaway: "We are all witnesses of these things but yet we refuse to prepare. We are waiting for that end to actually come and you know what, we will be surprised that it actually came. Yes, many will be surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "02",
        date: "2026-01-30",
        displayDate: "January 30, 2026",
        title: "SURPRISED 02",
        paragraphs: [
            "God began to lay bare His redemption plan for mankind. He sent various functionaries to prepare men for what was going to come. Prophets, from Moses to Malachi, even Kings from David to Solomon, they all spake about the mystery that was about to be unveiled.",
            "It was revealed to man how that GOD was going to dwell amongst His people. The place of His entrance into the earth realm, the vessel through which He would come, the circumstances that would surround His coming as well as the assignment that would be saddled upon His shoulder; were all put on display.",
            "King David in His prophetic worship ministry sang a hymn that depicted the reign of Christ, His painful death on the cross and even His resurrection. Unfortunately, man refused to prepare for the details of the prophecy.",
            "So GOD in Christ Jesus came, the Messiah lived among His people and they knew Him not. His life fulfilled all the scriptures and prophecies as they had learnt, yet they still couldn't recognize Him.",
            "It's until He hang on the cross and the land became dark that they hit their chests in regrets realizing they had crucified their king. Some still didn't believe until He rose again from the dead and they saw Him that they got surprised that all along the LORD was living among them.",
            "There are those that still argue about the Lordship of Christ Jesus. Others still deny His coming and some are still awaiting the first coming of the Messiah. Despite all the signs and pieces of evidence, they continue to set up themselves for Surprises."
        ],
        takeaway: "Many will be surprised.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "SURPRISED",
        number: "01",
        date: "2026-01-29",
        displayDate: "January 29, 2026",
        title: "SURPRISED 01",
        paragraphs: [
            "Surprise normally occurs when something is done to someone that he or she never expected. It also occurs when something we expected happened in a way we didn't imagine. A surprise can be good and it can also be bad.",
            "GOD in His wisdom and mercy began to prepare man for what is to come. He began to prepare mankind for eternity. He has done this in His love so that man will not be Surprised when these events begin to unfold.",
            "Unfortunately, man has chosen to register for disturbing surprises. Just as it was in the days of the Herald of righteousness Noah, when he prepared them for what was to befall the earth. They refused to listen for decades and waited to be surprised. When it had rained for hours, they were surprised, unfortunately, this kind of surprise only ends in regrets.",
            "That is how today, GOD has send emissaries to speak against iniquity but man is eager to be surprised by what will become of workers of iniquity.",
            "When a sister is told to flee immorality, she won't, but she'll be surprised that she got pregnant \"unprepared\". Bro, is told to keep off drugs and it's noise to him until his lungs fail and he's surprised that his lifespan is so shrunk. ( These things we write in love and hope, not condemnation)."
        ],
        takeaway: "Why do men long for surprises they won't like?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "32",
        date: "2026-01-28",
        displayDate: "January 28, 2026",
        title: "THE SPIRITUAL MAN 32",
        paragraphs: [
            "Brethren, to this end we have come to the understanding of who a spiritual man is. All of us are invited to moments of seclusion for self examination. It is time to be true to ourselves.",
            "Spirituality is a life not merely an appearance. It is substance, not just a form. It doesn't begin from acts rather springs from within the heart. It is a consequence of a new government taking office over a man's life.",
            "The test of a spiritual man is not based on how loud he shouts in prayer, but how much he frowns against iniquity. It's not based on how beautiful her dress is, but how gentle her spirit is. Not in the articulacy of speech but on the trustworthiness of his utterance.",
            "In summary, the litmus test of a truly spiritual man is on the basis of CHARACTER. If the character is wayward, everything else is put to question."
        ],
        takeaway: "After examining yourself, help answer this question; ARE YOU A SPIRITUAL MAN?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "31",
        date: "2026-01-27",
        displayDate: "January 27, 2026",
        title: "THE SPIRITUAL MAN 31",
        paragraphs: [
            "\"Galatians.5.22 - <em>But the fruit of the Spirit is <strong>love, joy, peace, longsuffering, kindness, goodness, faithfulness, 23 - gentleness, self-control</strong>. Against such there is no law</em>.\"",
            "The spiritual man bears self-control. Just as the name goes, this man has control over self. Self is perpetually against spirituality and it seeks its own pleasure. A man that can say no to his appetites, proclivities and even genuine propensities is a spiritual man.",
            "A man that walks in the spirit will not gratify the desires of the flesh. It takes denying self, by crucifying it, to be a follower of Christ Jesus. The Apostle Paul says, \"I beat my body and put it under lest after preaching to others, I become a cast away.\"",
            "All males are attracted to females. The reason why ones attraction will lead to fornication while the other will not is because SELF was controlled. Everyone can be hungry, but in that hunger, someone else can be fasting. The reason he could fast is because he could control self.",
            "Two people are offended. One will shout and fight while the other will silently walk away. The former is controlled by self while the other controls self.",
            "Do not be deceived brothers. No one has more feelings than another. Everyone has emotions, desires and appetites. Our response to these realities reveals whether or not we have self control. A spiritual man has succeeded to subjugate self. He doesn't respond to what the body wants but the body aligns to what he wants."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "30",
        date: "2026-01-26",
        displayDate: "January 26, 2026",
        title: "THE SPIRITUAL MAN 30",
        paragraphs: [
            "\"Galatians.5.22 - <em>But the fruit of the Spirit is <strong>love, joy, peace, longsuffering, kindness, goodness, faithfulness, 23 - gentleness, self-control.</strong> Against such there is no law.</em>\"",
            "Faithfulness is a prominent character in the life of a spiritual man. Faithfulness refers to steadfast loyalty, keeping vows or promises and being committed to duty.",
            "When delegated a duty, a spiritual man does it as assigned. He doesn't need strict supervision to perform his duties. The LORD Jesus told us a faithful servant is the one whose master finds doing what he was left to do.",
            "Some believers even at their places of work must be monitored to handle the very duties they are being paid for. At church, their pastor must follow up and beg them to do that which they're assigned to do.",
            "Spiritual men make vows or promises and make them good in time. This is where many fail in the test of faithfulness. Our God is consistent in faithfulness because whatever He says, He does. All His covenants are kept without fail.",
            "See, many brothers and sisters taking money from people and institutions promising to pay back, but they cut off their lenders instead of paying back. Infact, some boast that they took loans and didn't pay back. Bro, those your prayers, are they really in the spirit or it's pure acting?",
            "A spiritual man is loyal. Yes, he is loyal to God and also in regards to human relations. You find an elegant sister in church in secret relationships with four men, and she manages to make them all think marriage with her and sometimes she wants none of them. When she's speaking with tongues, it's easy to think she's meaning it, no, she's not.",
            "Friend Are you faithful? If not then;"
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "29",
        date: "2026-01-25",
        displayDate: "January 25, 2026",
        title: "THE SPIRITUAL MAN 29",
        paragraphs: [
            "Galatians.5.22 - <em>But the fruit of the Spirit is <strong>love, joy, peace, longsuffering, kindness, goodness, faithfulness, 23 - gentleness, self-control.</strong> Against such there is no law.</em>",
            "GOODNESS is another fruit evident in the life of a spiritual man. Goodness is an umbrella term that encapsulates empathy, sympathy, good intentions, benevolence and moral uprightness.",
            "A spiritual man is empathetic. He can feel the joy and the pain of others. He weeps with those weeping and rejoices with those in merriment. When any man is in a circumstance, whether relative of stranger, a spiritual man is touched.",
            "He cannot see a man in problem and let him be. The infirmities of others are as his own. This man doesn't wish evil on others and it's not just an outward thing but the inner intentions are always pure. Generosity is a lifestyle he lives. He generously gives to those in lack without expecting anything in return.",
            "A good man is morally upright. His ways are not questionable, he is blameless. There are moral standards that he upholds.",
            "When a brother is not moved by the pain of others, when a sister can laugh when others are mourning, when someone finds difficult to help others, when she does things with ulterior motives and when a person has a record of compromised morality, then they are not good. If they had GOD walking with them and working in them, they would exude goodness because our GOD is good. A good man is a spiritual man."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "28",
        date: "2026-01-24",
        displayDate: "January 24, 2026",
        title: "THE SPIRITUAL MAN 28",
        paragraphs: [
            "\"Galatians.5.22 - <em>But the fruit of the Spirit is <strong>love, joy, peace, longsuffering, kindness, goodness, faithfulness, 23 - gentleness, self-control</strong>. Against such there is no law</em>.\"",
            "One thing that you'll easily see in a spiritual man is KINDNESS. This is the state of being tender, calm or free from violence. It is also referred to as GENTLENESS. The Holy Spirit is gentle and so if He is resident in a man, he will undoubtedly be gentle too.",
            "A sister is walking into church well adorned then just before she enters through the door, an usher accidentally steps on her foot. Many times you'll see the sister shouting vehemently at the usher to the extent of throwing insults. The usher will be begging her to forgive, but she'll hiss, click and talk about how her expensive shoe has been ruined.",
            "Moments later, you see her crying in God's presence insomuch so that you can think she's enjoying the intimacy of fellowship. Most likely, she's just acting, she's not spiritual.",
            "A pastor that easily shouts at his members, a Man whose hand is quick to swing and slap his wife, a brother that delights in violence, and many times when they are wronged, no one can handle them until they have gotten back at the person who hurt them either deliberately or accidentally. Such people are not kind, they are unspiritual.",
            "They cannot easily say sorry. They cannot address people just normally while talking to them. Their tone is often harsh and spitefully looks on others. Exchanging words in public is not a big deal for them. They're always in the mood for a fight at the slightest provocation.",
            "Gentleness is lacking, kindness is far from their hearts. Even though they have titles in church, they're far from being spiritual."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "27",
        date: "2026-01-23",
        displayDate: "January 23, 2026",
        title: "THE SPIRITUAL MAN 27",
        paragraphs: [
            "\"Galatians.5.22 - <em>But the fruit of the Spirit is <strong>love, joy, peace, longsuffering, kindness, goodness, faithfulness, 23 - gentleness, self-control</strong>. Against such there is no law</em>.\"",
            "LONG-SUFFERING is another fruit a spiritual man bears. Long-suffering is the ability to be patient in troubles, insults or annoyance over a period of time. This is also called forbearance.",
            "GOD empowers a spiritual man Inorder to reach out to other people. One of the things to expect in the adventure to touch lives and win souls, is OFFENCE.",
            "The same people you're reaching out to will betray you, lie and even insult you. Those under your discipleship will repeatedly go against what you taught them. What will cause the spiritual man to continue serving in such unpleasant circumstances is LONG SUFFERING.",
            "It is not just patience but patience in adversity. Study the life of the LORD Jesus. After healing their kinsmen, they said He was working by the prince of devils, yet the next day He still went out to heal more. He fed them and they all left, yet he continued doing good. They stoned Apostle Paul until he was clinically dead, yet when he arose, instead of going home, he went on to preach in another city.",
            "How come you broh, at a slight provocation you've already uttered a curse? How come you've cut off everyone just because they did something unpleasant? Every attack, you're retaliating with insults following. Are you truly a spiritual man?",
            "A spiritual man has every reason to quit, give up, fight back, yet he chooses to remain on course. It's the very nature of GOD that even though men continue in sin, they hurt Him, they provoke Him but He still knocks on their hearts waiting their answer for repentance."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "26",
        date: "2026-01-22",
        displayDate: "January 22, 2026",
        title: "THE SPIRITUAL MAN 26",
        paragraphs: [
            "\"Galatians.5.22 - <em>But the fruit of the Spirit is <strong>love, joy, peace, longsuffering, kindness, goodness, faithfulness, 23 - gentleness, self-control</strong>. Against such there is no law</em>.\"",
            "PEACE is another fruit that a spiritual man bears. It is that inner calmness, a state of tranquility and harmony. It can also be referred to as freedom from anxiety and contentions.",
            "The LORD Jesus Christ is the prince of peace. When He is present in a man's life peace will be his reality. The scriptures call this kind of expression, \"<strong>peace that surpasses all understanding</strong>\".",
            "The three Hebrew men are before a fiery furnace and when given an opportunity to deliver themselves they tell the king, \"<strong>We will not be careful to answer you in this matter... We will not bow</strong>\". That is peace.",
            "Apostle Peter was in prison and was scheduled to be executed the next day. I thought he would be shaking, weeping and praying, but no he was deeply asleep as though he didn't care whether he lived or died. It's peace.",
            "See a man that is living as though there's no challenge in his life. He has reasons to be running Helter skelter from pillar to post, but he's steadfastly doing his stuff. You expect him to be fighting, retaliating and defending himself but it seems he even doesn't care that he was defamed. The peace of GOD has flooded this man.",
            "Just like the LORD Jesus slept in a boat that was being wrecked by the magnitude of the storm, so is the experience of a spiritual man. He is anxious for nothing, he knows that GOD is with him and therefore he's already more than a conqueror."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "25",
        date: "2026-01-21",
        displayDate: "January 21, 2026",
        title: "THE SPIRITUAL MAN 25",
        paragraphs: [
            "\"Galatians.5.22 - <em>But the fruit of the Spirit is <strong>love, joy, peace, longsuffering, kindness, goodness, faithfulness, 23 - gentleness, self-control</strong>. Against such there is no law</em>.\"",
            "The second fruit a spiritual man displays is JOY. Joy refers to innate elation, pleasure or extreme delight. This is different from happiness because it cannot be naturally understood.",
            "While happiness depends on circumstances, joy is independent of circumstances. It is a constant state of delight within a man.",
            "You'll find in scriptures phrases such as, \"Rejoice always\" and another says, \"Rejoice when you go through diverse trials\". All these statements defy logic.",
            "How can one rejoice when hungry, when in pain, when betrayed, when falsely accused, when hurt, in loss, when disappointed? It is because the LORD dwells in Him and the scriptures prove this reality saying, \"In the presence of GOD is fullness of Joy\".",
            "Despite the outward challenges, the Holy Spirit within the man continues to assure him of the glory that awaits him. Despite the visible status, the LORD keeps showing this man his riches in glory. That's why you can take away his rights yet in prison he'll be singing hymns. It's called JOY.",
            "Is your joy constant or is it influenced by the things that buffet you outwardly? Test whether you're a spiritual man."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "24",
        date: "2026-01-20",
        displayDate: "January 20, 2026",
        title: "THE SPIRITUAL MAN 24",
        paragraphs: [
            "Let's examine the fruits a spiritual man bears.",
            "\"Galatians.5.22 - <em>But the fruit of the Spirit is <strong>love, joy, peace, longsuffering, kindness, goodness, faithfulness, 23 - gentleness, self-control</strong>. Against such there is no law</em>.\"",
            "Let's look at Love. This is not a feeling, it is more than affection. This is the kind of love that could only be illustrated sufficiently by GOD The Father and His Son the LORD Jesus Christ.",
            "The manner of love that one laid down His life for the ones He loved. This is love; that a man considers the welfare of other men above his own. He sacrifices his laughter that others may smile, goes hungry that they may eat, pay that they may be debt free.",
            "This man's achievement is to see others treated as he deems just. Not out of compulsion though but an effortless endeavor to enforce the good of others.",
            "You can't claim to be spiritual and be insensitive to the plight of others. A spiritual man that makes statements like, \"I live my life for I, me and myself\", that's a masquerade.",
            "You gossip people, lie against them, engage sorcery, wish them evil, refuse to forgive them and so on yet you want to be called spiritual? Perhaps in the other kingdom, not of GOD and His Christ.",
            "GOD is Love, so if He lives inside of you, Love should flow from you unhindered."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "23",
        date: "2026-01-19",
        displayDate: "January 19, 2026",
        title: "THE SPIRITUAL MAN 23",
        paragraphs: [
            "How do we derive the actual nomenclature of a tree? Is it by the leaves, the stem or maybe the roots? What if we are in a civilization where the scientifically derived dichotomous key doesn't exist or in a farming setup where grafting is a norm? How easily can we distinguish one tree from another?",
            "Scripturally, the LORD Jesus gave us a simple technique of identifying trees, yes, by observing the FRUITS. Leaves can bear similar network of veins, stems can bear the same texture, the roots too can have the same depth but fruits will never be the same.",
            "Therefore we know trees by their fruits. What distinguishes a spiritual man from a masquerade is the fruits visible in their lives. A masquerade can emulate every external manifestations of a spiritual man but their fruits will always separate them.",
            "That is why one of the evidences that a man has the Holy Spirit residing in him is the fruit(s) of the Holy Spirit. You shall know them by their fruits."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "22",
        date: "2026-01-18",
        displayDate: "January 18, 2026",
        title: "THE SPIRITUAL MAN 22",
        paragraphs: [
            "When a man embarks on the spiritual adventure, his circle of friends begin to shrink, his company detaches, closest allies become distant. This is because he no longer fits into their class, he doesn't subscribe to their ideologies and neither walks in their ways.",
            "Before encounter with the Lord Jesus Christ, this man lived in iniquity as a norm. When he saw violence, he was pleased with it. To him stealing and cheating were some of the many ways of survival.",
            "He defended immorality to the extent that he believed no man can live without illicit sexual engagements. Those days, he found joy doing everything anti-God. It was so easy to slay another man, smoke another pack, exchange words with the mom and so forth.",
            "He wasn't alone, many were of like mind, doing the same things. When Jesus took over the Lordship of his life, suddenly he begins to frown at sin. The things he loved begins to disgust him.",
            "Committing iniquity to him becomes a very difficult task and it grieves his spirit to sin or be in the atmosphere where it's being done. That is why many depart from him. His life does not align with their doings, so the company expels him. Spirituality is a lonely journey.",
            "The fear of the LORD, brings about hatred for evil and this is the making of a spiritual man."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "21",
        date: "2026-01-17",
        displayDate: "January 17, 2026",
        title: "THE SPIRITUAL MAN 21",
        paragraphs: [
            "The LORD Jesus Christ began to issue a figurative explanation of the ways that lead to the two possible eternities. There's a broad way and on it is a wide gate, MANY GO through it. Then there is a difficult road, and a narrow gate, only A FEW find it.",
            "While the broad way is readily available for voyage, the difficult way is to be sought after and only a few in that adventure find it. The irony is that the convenient broad way and wide gate leads to an eternity called destruction whilst the difficult way and a narrow gate leads to life.",
            "A spiritual man treads on the difficult way. Take his phone and see that he doesn't listen to anything else except that which edifies. The playlist is not as mixed and confused like that of other believers.",
            "A clueless brother has six kinds of music on his phone. On Sunday morning, he's fellowshipping with angels with Pa' Don Moen's songs, then after church he's listening to slow sensual music. He says it's educative on matters love.",
            "Next day his house is vibrating with sounds of gengeton, songs full of morally degrading sentiments. He's waiting for next Sunday to post on his status one \"I have decided to follow Jesus, no turning back\" song. And Monday the cycle repeats as though the decision to follow Jesus on Sunday was just a rhyme.",
            "Such is a man that has not found the difficult way. He doesn't know the way to the narrow gate. He is a religious man yet to come into the realities of spirituality."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "20",
        date: "2026-01-16",
        displayDate: "January 16, 2026",
        title: "THE SPIRITUAL MAN 20",
        paragraphs: [
            "Looking into the letters of a Spiritual man, we find a striking statement which goes; \"2Corinthians.5.14 <em>For the love of Christ constraineth us; because we thus judge, that if one died for all, then were all dead</em>:\"",
            "The love of GOD constrains, yes it does. Everyone else has many options but a spiritual man treads on a very narrow road. His options are very few and sometimes there are none at all. The man is constrained by the love of GOD.",
            "You remember how your wife did something that offended you which if it was someone else you would have rendered a swift slap, but you didn't. Love constrained you.",
            "Your son did something and you decided to lessen the punishment which if it were another person you'd have escalated the issue. It's love that made all the difference.",
            "There are many things the world is displaying, yet you turn aside because you don't want to offend the LORD. You know the momentary pleasure you'd have gotten from doing the biddings of the merchandise of iniquity at your disposal, yet for the love of GOD, you counted everything worthless.",
            "This is the modus operandi of a spiritual man. He is regulated by love, his actions proceed from love, yes, his love for GOD. Friend, how come for you it's always about you and never about GOD? You're not spiritual."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "19",
        date: "2026-01-15",
        displayDate: "January 15, 2026",
        title: "THE SPIRITUAL MAN 19",
        paragraphs: [
            "Have you seen a man whose lifestyle in church is not different from when he's outside the church building? Have you seen a woman that honours the Pastor in church and moreso her husband at home?",
            "Have you seen a brother that is chaste on good Friday as he is on the Easter morning? Have you seen a sister whose closet has no two different kinds of apparels for Sunday and others for the rest of the days?",
            "If you have seen one, then you have seen a spiritual man. A spiritual man has come to the knowledge that GOD is not confined within the perimeters of the church compound. He knows God is very present in his palour as He is in his bedroom. He understands that GOD is concerned about His lifestyle in church as much as He does when outside of church.",
            "How come many are not disturbed that they're obviously living two different lives at the same time? If your neighbor cannot expressly tell whether you're saved or not, then you're not spiritual."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "18",
        date: "2026-01-14",
        displayDate: "January 14, 2026",
        title: "THE SPIRITUAL MAN 18",
        paragraphs: [
            "Sacred Whispers continue to uproot the wrong mindset the enemy began to sow amongst believers, that spirituality is merely captured in acts.",
            "This mindset has made Christendom to be laughable because there's barely a difference between a pagan and a devout church goer.",
            "They have seen us in the workplaces, in the market, in the streets and they know we're only actors whose stage is in buildings where we converge to perform every Saturdays and Sundays.",
            "They no longer believe GOD hears our prayers because after praying we gossip with them. After preaching we flirt with their sisters. After fasting, we bribe their uncles for jobs. Now the world thinks spiritual men are men who are intentional on Sundays and careless on Monday.",
            "The world needs to know that what they have seen is not what true spirituality is. The attitude of a Spiritual man towards a life of compromise is very distinct, which we continue to address."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "17",
        date: "2026-01-13",
        displayDate: "January 13, 2026",
        title: "THE SPIRITUAL MAN 17",
        paragraphs: [
            "Once the Holy Spirit domiciles inside a man, the economy of life is set in motion. The antenna that used to capture signals from darkness begin to malfunction. The receptacles that were so sensitive to the radar of iniquity are made numb.",
            "The man who once found pleasure in sin, now looks at it as an impossibility. This man becomes so sensitive to GOD. Everything he does, a question that subconsciously pops up in his heart is, \"will my GOD be pleased\". He no longer lives for himself but for God.",
            "The economy of life gives this man ability to live above sin. It introduces the love of GOD into his heart. A religious man does not sin because he wants to avoid hell, but a spiritual man does not sin because he loves GOD.",
            "Such man was Joseph. When Potiphar's wife presented an offer many would not think twice to grab, Joseph adamantly refused. Not because he feared Portipha, neither hell fire, all he said was, \"<strong>How can I do such thing to sin against my GOD</strong>\".",
            "That is a spiritual man; too sensitive to GOD. Before he moves, he stops to pay regard to the marching orders of his master_ Jesus Christ."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "16",
        date: "2026-01-12",
        displayDate: "January 12, 2026",
        title: "THE SPIRITUAL MAN 16",
        paragraphs: [
            "In his letter to the Colossians, Apostle Paul begins to unveil to us a mystery hidden for eons. He summarized it in the phrase, \"<strong>Christ in us the Hope of glory</strong>\".",
            "This mystery explains why a man can suddenly begin to demonstrate a life of invincibility like the divine. It is because in the wisdom of God, man could become a vessel that carries GOD. A mystery that cannot be carnally discerned. It is this very mystery that makes it possible for a man to be spiritual.",
            "A spiritual man has traded his soul for eternal life which is in Christ Jesus. Such a man doesn't have a life of his own, his life belongs to Christ. From his daily walk in life, it is easy to see that he is not in control of his life.",
            "They dress to please God. Yes, there can be an array of fashions to choose from, but their choices are few. There are places they cannot set their feet. They're careful what to listen to and to watch, not because they wouldn't want to but because they don't have a life of their own.",
            "When you meet a spiritual man, he will tell you, \"<strong>I am crucified with Christ but I live, yet not I but Christ who lives in me</strong>.\" Oh, so it's not him that doesn't want to listen to secular music, it is Christ in him. He would have lived like others but the difference is that it is no longer him but Christ in him.",
            "They that live for themselves and are proud to say, \"my life, my choice\", even though they perform religious rites, they are not spiritual men."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "15",
        date: "2026-01-11",
        displayDate: "January 11, 2026",
        title: "THE SPIRITUAL MAN 15",
        paragraphs: [
            "See a spiritual man, he lives like someone out of this civilization. You cannot tell from whence he is and where he's going, just like wind. His generation cannot understand him, they cannot understand why he is not subscribing the the demands of the system.",
            "Apostle Peter addresses this in his Epistle saying,",
            "\"1Peter.4.3 - <em>For we have spent enough of our past lifetime in doing the will of the Gentiles--when we walked in lewdness, lusts, drunkenness, revelries, drinking parties, and abominable idolatries. 4 - In regard to these, <strong>they think it strange</strong> that you do not run with them in the same flood of dissipation, speaking evil of you</em>.\"",
            "It is strange to the world that you are not doing what they are doing. They're asking, how is it that the same guy that used to gulp on beer like water suddenly not interested in our weekend parties.",
            "The guy that every evening had a new damsel in his apartment, now he is seen evangelizing and in the evening fellow residents in that apartment look at him as he returns alone with only his bible. As he enters the house, they're wondering, \"what happened?\"",
            "The world cannot understand that the things that used to give pleasure have lost taste because a new government is in power, and Jesus Christ is LORD. This is the forging of a spiritual man."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "14",
        date: "2026-01-10",
        displayDate: "January 10, 2026",
        title: "THE SPIRITUAL MAN 14",
        paragraphs: [
            "The LORD Jesus resides inside man through the Holy Spirit. It now makes sense when John the beloved states that, \"... He that is in us is greater that he that is in the world\". A spiritual man is one that has become an edifice in whom the Godhead is domiciled.",
            "Having a Lord means one has come under the government of this Lord. Every government abides by a constitution. When the LORD inhabits a man, He begins to introduce him to the laws of the Kingdom of God.",
            "A spiritual man is one whose life is already an evidence that he is regulated. Appetites are altered, ambitions are abased, what used to be appealing lose attraction. Suddenly a man refuses to adopt the status quo of his generation. This is the journey of becoming a spiritual man."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "13",
        date: "2026-01-09",
        displayDate: "January 9, 2026",
        title: "THE SPIRITUAL MAN 13",
        paragraphs: [
            "The journey of a spiritual man begins the day he hears the gospel of Christ, believes in GOD and His Son Jesus Christ; that He came in the flesh, died and rose again and when man confesses this that he has believed with his mouth.",
            "The imagery used in the scriptures is that the LORD stands at the door of the man's heart and knocks. When that man opens the LORD enters and that's when the process of regeneration begins.",
            "Before man allowed the LORD, there were strongholds in his heart. Strange spirits were domiciled in his vessel. Lusts, inordinate desires, ungodly thoughts were littered everywhere in the heart.",
            "When Jesus enters this heart with the permission of the owner which reads, \"be my LORD\", He begins to undo everything satan had done in that heart. He cleans whiter than snow, then He sits enthroned.",
            "That is why it is written, \"He who comes to Christ Jesus is a NEW creation, the old is gone, the new has come.\" This is what being born again is. When men look at a man's current state, they cannot compare with what he used to be. This is the making of a spiritual man."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "12",
        date: "2026-01-08",
        displayDate: "January 8, 2026",
        title: "THE SPIRITUAL MAN 12",
        paragraphs: [
            "Learn the behavioural development of man since birth. The child without being trained enters the earth realm with a sharp and seemingly painful cry. When he begins to grow, we see shyness, timidity and grip of fear setting in. By the time he is a toddler, he is seen fighting with the mates and once in a while to avoid apprehension from the parents, he will lie.",
            "How did this soul learn all these strange ways? It is a nature, it was not taught. Since the fall of mankind, this nature was imputed on everyone that proceeded from the first Adam after the fall. That is how Cain could kill at the time he had not seen anyone kill. How did he know that smiting a man would end his life? There's a nature within that informed his actions.",
            "The LORD Jesus Christ spoke in the gospels revealing the inward realities of a fallen man. \"Matthew.15.19 - <em>For out of the heart proceed evil thoughts, murders, adulteries, fornications, thefts, false witness, blasphemies:</em> 20 - These are the things which defile a man: but to eat with unwashen hands defileth not a man.\"",
            "The above listed sins are all captured in the heart (the inward part) of a man. It means, if a man is to be spiritual indeed then a reengineering must be orchestrated, to uproot and plant, to restructure the heart of man again so that it can incline away from evil and towards God.",
            "In the prayer of King David he asks God for something. \"Psalm 51:10 <em>Create in me a clean heart, O God; and renew a right spirit within me.</em>\"",
            "This is what being born again is. When renovations are set in motion in the inward parts of a man."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "11",
        date: "2026-01-07",
        displayDate: "January 7, 2026",
        title: "THE SPIRITUAL MAN 11",
        paragraphs: [
            "The default state of every man that is born into the world is after the order of the fallen man. The king David in his repentance after sinning against GOD according to Psalm 51, made a statement of interest, \"<em>Behold, I was shapen in iniquity; and in sin did my mother conceive me</em>.\"",
            "David acknowledges that he arrived on this earth perfect in physical appearance but within him were weaved different protocols of departure from the nature of GOD. This was not only peculiar to David, it is so to every one of us. That default state is called the flesh and responsiveness to this nature is what leads to sin and hence death.",
            "The flesh is what accommodates various proclivities and appetites that seek to keep man perpetually from fellowship with GOD. So if another state of affairs is to be introduced to the life of a man, he must go through the process called being born again.",
            "The words of the LORD Jesus Christ begin to echo, \"<em>except a man be born again, he cannot see the kingdom of GOD</em>\". If we will be spiritual indeed, then it's inevitable that we must revisit such fundamentals."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "10",
        date: "2026-01-06",
        displayDate: "January 6, 2026",
        title: "THE SPIRITUAL MAN 10",
        paragraphs: [
            "The LORD Jesus continued using the symbols of a cup and platter to explain the kind of vessels men were and who they were supposed to be. He did not downplay the spiritual activities the religious leaders of his time were doing. After identifying the cause of their unfruitful labours, He went on to explain to them how their labours can yield much.",
            "Matthew.23.26 <em>Blind Pharisee, <strong>first cleanse the inside of the cup and dish,</strong> that <strong>the outside of them may be clean</strong> also.</em>",
            "He said once the inside is cleaned, the outside will be clean. It is possible to wash the outside and for nothing to happen to the inside, but it is impossible to wash the inside and the outside to remain unclean.",
            "The outward appearance should be a testament of the inward state. If man struggles to maintain the outward appearance, it is a report card that there's a problem with what is in him."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "09",
        date: "2026-01-05",
        displayDate: "January 5, 2026",
        title: "THE SPIRITUAL MAN 09",
        paragraphs: [
            "Having sufficiently established that spirituality is not an appearance, we move on to prove that it is a living experience. Samuel the great prophet of GOD once saw Eliab the son of Jesse and from outward appearance he qualified to be a king, but God told Samuel, \"I don't look at the outward appearance but the heart\".",
            "Eliab was not rejected because of his stature and countenance but because of what is invisible to men _ the content of his heart. The Pharisees were men acquitted with the law, known for fasting, giving and praying for long. All these are vital, necessary spiritual activities, yet the LORD testified against them saying;",
            "Luke.11.39 \"... <em>Now do ye Pharisees make clean the outside of the cup and the platter; but your inward part is full of ravening and wickedness</em>.\" This is the state of many believers. Outwardly very spiritual, but inwardly, nothing to talk about.",
            "For long we have tried to perfect the outside of the cup and we wonder why we are still not useful to the LORD. It is because we have forgotten the inside. No matter how thirsty a man is, even if the cup is attractive and big, if it's dirty inside, he won't drink from it. True spirituality springs from within."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "08",
        date: "2026-01-04",
        displayDate: "January 4, 2026",
        title: "THE SPIRITUAL MAN 08",
        paragraphs: [
            "\"<em>Fake it until you make it</em>,\" they say. Unfortunately this doesn't work for spiritual realities. The fact that one can fake it, means something is witnessing within him or her that the thing can be done and that he or she can become that which he or she's trying to appear like.",
            "Imagine someone buying a phone and after interacting with it, the person says it is fake. How did the person reach that conclusion? It is obvious that the real exists and he knows the features. If there was no real, he wouldn't have been able to tell a fake one.",
            "This implies that instead of merely doing spiritual acts and having an appearance, one can actually be spiritual. The cost of trying to maintain an appearance is too high and that is why many people give up along the way.",
            "We have seen some figures that tried to present themselves to the public as affluent when in reality they had nothing. In the desperate attempt to catch up with the false standard they have displayed, they normally get exhausted and often end up depressed and forgotten.",
            "That is what happens; someone who was once perceived as a firebrand is suddenly seen indifferent about spiritual things. Once a proclaimer of holiness, now a defender of compromise. Once an ambassador of Christ Jesus, now an enemy of the cross.",
            "Many times it is because they did spiritual acts innocently believing it'll count, but after some time of no fruits, they conclude it cannot be done and so they shrink back."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "07",
        date: "2026-01-03",
        displayDate: "January 3, 2026",
        title: "THE SPIRITUAL MAN 07",
        paragraphs: [
            "Let us create two fictional characters and give them names Paul and Pauline. Every Sunday Paul is in church, he is the youth leader. In church we see Paul serving passionately and praying fervently.",
            "Sister Pauline is a renown worshipper in the same church. The way she breaks down in tears while singing makes the whole church to enter the mood of repentance. At a glimpse, she is an epitome of who a virtuous woman is.",
            "Immediately after the service Paul and Pauline goes to the same house which neither of their parents is aware. Probing into the issue, we realize that even though unmarried they're living like husband and wife.",
            "On Tuesday, Pauline is seen scantly dressed going to the market, back in their house Paul is resting with secular music playing in the background.",
            "If you saw them on Thursday they're exactly opposite of who they are on Sunday. What spirituality is it that makes Paul pray so fervently that doesn't tell him fornication is sin? What Spirituality is it that advises Pauline to cry in worship before everyone but cannot rebuke her secret life?",
            "Have you heard sisters say, \"Church guys are fake?\" It is Pauls they met. Brothers say it's better to get a wife outside of church, yes, they have been with Paulines and they know all they have is an appearance of Spirituality."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "06",
        date: "2026-01-02",
        displayDate: "January 2, 2026",
        title: "THE SPIRITUAL MAN 06",
        paragraphs: [
            "Study the two rulers of the firmament, the Sun and the moon. The night precedes the day and so the first ruler we are likely to encounter is the moon. At night he moves majestically through the expanse with elegance, a shining beauty.",
            "The inhabitants of the earth stare at the moon with such admiration as long as it is night. It is easy to say \"I want to shine like the moon\", yes, the desire is good unfortunately it's only so as darkness thrives.",
            "In the morning the yellow horizons announce the rising of another ruler. Suddenly, the moon that seemed bright at night begins to lose its glow. The glow begins to fade until it remains pale and without attraction. It is when the sun emerges that we now realize the moon was not really shining.",
            "In the day, the moon doesn't leave the expanse, it's as though it's staring at the sun and at night it begins to reflect the light of the sun. All along we thought the moon could produce light, not knowing it was just reflecting what it doesn't have.",
            "Scientists continue to reveal to us that while the sun is a mass of burning gases, the moon is just a mass of dusty rocks.",
            "That is how most of us believers are. We do things that look spiritual, yet we are deep in the flesh. We carry a form of godliness, yet denying the power thereof. We can only shine in the space where ignorance is prevalent, but when truth comes, then it is discovered that everything we were doing was nothing more than gimmicks and charade.",
            "Don't be like the moon, appearing like you are on fire when in essence you're only imitating those who are actually on fire."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "05",
        date: "2026-01-01",
        displayDate: "January 1, 2026",
        title: "THE SPIRITUAL MAN 05",
        paragraphs: [
            "There's an incident in the scriptures when the LORD Jesus walking with His disciples saw a fig tree. This tree had every appearance of a fruitful tree.",
            "Looking from afar, it was attractive to the eyes. The passers by were attracted and so was the LORD Jesus. It was only after coming under it that it was discovered, the tree had no fruit at all. The LORD cursed the tree because of its deception.",
            "This is a true reflection of most of us in church. The weight of our tongues are a testament that we have walked with the Ancient one. Our dressing, a testimony that we are authors of morality. Our sermons like words of the ancient scrolls made flesh again.",
            "This is only so until people come close to us. Oh, then they know we were just fig trees with attractive leaves, yet without fruits. Yes, we are only spiritual in appearance but void of the very substance that makes men spiritual."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "04",
        date: "2025-12-31",
        displayDate: "December 31, 2025",
        title: "THE SPIRITUAL MAN 04",
        paragraphs: [
            "The church of the 21st century has mastered the art of appearance without substance. Some of us think spirituality is in titles, so we call ourselves Apostles because we believe it's the highest level of spirituality. We dress to be perceived as ministers, yes, we intentionally do that.",
            "In prayer meetings, the postures we take tend to connote the level of our intimacy with GOD when in essence the posture is just an imitation to appear like a certain man of God.",
            "Our singers spend time listening to a certain worshipper, just so as to master the way he or she does her singing. In church they sing and even pray exactly like the singer they watched. It is in our days that we mimick even the syllables of our tongues.",
            "We are doing everything possible to the end that we will be perceived as Spiritual men. Of course, before men we may attain that reputation of spirituality, but in heaven, many times they see a bunch of actors doing drama on the pulpit. Yes, we know how to appear like what we are not."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "03",
        date: "2025-12-30",
        displayDate: "December 30, 2025",
        title: "THE SPIRITUAL MAN 03",
        paragraphs: [
            "There are many servants of GOD whose lives give witness of their spirituality. In many ministrations, their names are mentioned in reference to the supernatural experiences that happened through them.",
            "Sisters admire to be like the woman of GOD, Kathryn Kuhlman. Brothers are striving to walk in the spirit like Arch Bishop Benson Idahosa. The record of their lives prove that indeed these were spiritual men.",
            "Now a sister is dressing in long modest garments like Mama Kathryn Kuhlman, yet no single miracle is happening through her life. The brother is making bold declarations like Papa Idahosa, yet it's obvious his words are not striking any cord.",
            "This suggests something, that spirituality is not attained by our dressing. Dressing like a man of GOD doesn't make you one. Spirituality is not attained by our articulate speech. Speaking like a spiritual man of GOD doesn't make you one."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "02",
        date: "2025-12-29",
        displayDate: "December 29, 2025",
        title: "THE SPIRITUAL MAN 02",
        paragraphs: [
            "The spiritual man in our discourse is one on the side of light. Who is a spiritual man in the kingdom of GOD? What makes one spiritual? Who is really spiritual and who is not?",
            "There are well meaning brothers that have desired to be spiritual but because they didn't know how to go about it, they decided to watch those who are supposedly spiritual.",
            "We are always encouraged to follow them who through patience have obtained the promise. The Apostle Paul encouraged us to follow him as he follows Christ. We have such a cloud of witnesses, even spiritual men from whom we can learn.",
            "As good as this strategy is, many have ended up imitating the acts of spirituality thinking that those acts actually make them spiritual.",
            "So, many men full of the flesh are actors even on the pulpit masquerading as spiritual men, yet all they have is an appearance of spirituality without any spiritual substance."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "THE SPIRITUAL MAN",
        number: "01",
        date: "2025-12-28",
        displayDate: "December 28, 2025",
        title: "THE SPIRITUAL MAN 01",
        paragraphs: [
            "There's a knowing in every man that he is meant to be spiritual. Man knows that he is living in a state that is inferior to what God designed for him.",
            "It is easy to walk in the flesh, yet it is a great limitation because the greatest potentials of man are in the spirit.",
            "There are many who are discontent with their current state and want to unlock their spiritual propensities, unfortunately they don't know how. In the quest to be spiritual, many have ended up in dangerous dungeons while others have traded their souls.",
            "Innocent people have gone to high places to receive spiritual power, they have drunk unknown concoctions, others have risked navigating dark forests, some have bowed to strange deities while there are those that have bathed and slept in unheard regions of the earth just to be spiritual.",
            "This is the tragedy of knowing what you are or can be and not knowing how to be it. Yes, man should walk in the spirit, however, without knowledge he might end up in cohorts with the kingdom of darkness. The spiritual world is vast. The devil and his devils too are spirits and so in the attempt to be spiritual one can encounter such a one."
        ],
        takeaway: "Who is a spiritual man?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "25",
        date: "2025-12-27",
        displayDate: "December 27, 2025",
        title: "DUST & ASHES 25",
        paragraphs: [
            "To substantiate what we have already established, that we are the sacrifice to be offered unto GOD and that it is our responsibility as priests to offer ourselves, it's of necessity to appreciate Apostle Paul's revelation as regards the same.",
            "\"Romans.12.1 <em>I beseech you therefore, brethren, by the mercies of God, that ye present your bodies a living sacrifice, holy, <strong>acceptable</strong> unto God, which is your reasonable service</em>.\"",
            "The kind of sacrifice required by GOD is first LIVING, then HOLY. When these two are achieved, the sacrifice is called ACCEPTABLE. Meaning, it's possible to offer yourself as a sacrifice and not be accepted. What a painful occasion!",
            "Do you remember man of dust? A Living sacrifice is one that has transcended the realm of dust and walks in the Spirit. A man whose all reality is captured in dust is a dead sacrifice and cannot be acceptable.",
            "A Holy sacrifice is a sacrifice that has been purged. The method by which GOD purges is by the refiner's fire. GOD does not necessarily take pleasure in the sacrifice but in the aroma that results from its burning. This therefore means, a sacrifice that is not burning is unacceptable to GOD."
        ],
        takeaway: "The man that walks in the flesh as dust and is without the fire of the Holy Ghost, perfectly fits in the spiritual nomenclature of DUST & ASHES.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "24",
        date: "2025-12-26",
        displayDate: "December 26, 2025",
        title: "DUST & ASHES 24",
        paragraphs: [
            "Have you ever seen a brother that was at one time a shining light, just sinking into oblivion? A sister who was once vibrant is now seen advancing protocols of satan. How is it that the person that so much abhorred sin is now an advocate of the same?",
            "Many will jump into conclusion that the person was fake from the beginning. That is not so brethren. That is what happens when the fire is lost and thus when the light goes out.",
            "This is true for many brothers and sisters. Many people have their stories of how they served GOD in highschools, of how they won souls in their teenage, of how they preached passionately in campus. But today they are known as the mighty that fell.",
            "It is sad that they received fire but lacked capacity to keep it. They stopped supplying the wood. They stopped prayer, fasting, studying, worshipping in sounds, giving and so on. They can't recall when they meditated on the Word.",
            "It's not that satan became powerful, but that they lost their fire and their light slowly sunk into darkness. Like all who they delivered before, they are now in need of deliverance.",
            "The men that God made fire. When they walked they were pillars of fire, but now they are pillars of ashes. When we look at them there are signs and stories that they once burnt. They can still quote some scriptures and exude the knowledge of God but they are no where to be seen."
        ],
        takeaway: "It's a tragedy of flames of fire becoming pillars of ash. The LORD have mercy on us.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "23",
        date: "2025-12-25",
        displayDate: "December 25, 2025",
        title: "DUST & ASHES 23",
        paragraphs: [
            "How do we sustain this fire? By consistently supplying the wood. Wood for a believer is that activity that keeps you on fire for God and thus the reason for your shining.",
            "To some, studying a certain number of chapters of the bible daily is wood. Others pray for a certain time daily and they keep at it, it is wood. Some have scheduled consistent fasts, that fasting is wood. Others raise sounds daily to God, there are those that give liberally always, it is wood.",
            "Friends, the extent to which sacrifices burn, is dependent on how much wood is supplied. A man that prays for hours consistently will obviously burn more that one who doesn't or does inconsistently.",
            "The one that prays, fasts, studies the word, worships, sings, gives and does all that consistently, will undoubtedly burn and shine more than the ones that do only one or a few of those."
        ],
        takeaway: "To sustain the fire, the wood must be supplied without fail.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "22",
        date: "2025-12-24",
        displayDate: "December 24, 2025",
        title: "DUST & ASHES 22",
        paragraphs: [
            "A lamp does not give light just because it is new. I mean, you won't emit light just because you are born again. You can be born again and still endure the scourge of satan's atrocities as those in darkness.",
            "A lamp does not give light just because it has oil. Even if there is a massive reserve of oil, that doesn't make the lamp to produce light. Oh, it's true. Yes, you can be full of the Holy Spirit and yet not stand out in your generation. Let's learn from the LORD Jesus Christ.",
            "Luke.4.1 - <em>And Jesus being <strong>full of the Holy Ghost</strong> returned from Jordan, and was led by the Spirit into the wilderness,</em>",
            "Luke.4.14 - <em>And Jesus <strong>returned in the power of the Spirit</strong> into Galilee: and there went out a fame of him through all the region round about.</em>",
            "In verse 1, Jesus was full of the Holy Ghost (oil) yet He remained unknown. The regions round about were still in darkness. But in verse 14 He RETURNED in the POWER of the Spirit and His fame went abroad."
        ],
        takeaway: "There's great potential in the oil which will only come out if it is provoked by a fire. Every time we see believers blending with the world it's not an evidence that they are without the Spirit but it could be that they have refused to burn.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "21",
        date: "2025-12-23",
        displayDate: "December 23, 2025",
        title: "DUST & ASHES 21",
        paragraphs: [
            "It is one thing to receive fire and it is another to sustain it. Whenever combustion stops, light goes out. It is possible to rule over darkness in one day and to be mastered by it in the next.",
            "It is the LORD Jesus that sets men on fire, but it is man's responsibility to sustain the fire.",
            "There is a similitude of this reality captured under the old covenant. It was the priest's duty to offer sacrifices on the altar and there was a decree from GOD which stated;<br>\"Leviticus.6.13 - <strong>The fire shall ever be burning upon the altar; it shall never go out.</strong>\""
        ],
        takeaway: "In the new covenant, we have been made a royal priesthood unto the LORD according to the Epistle of Apostle Peter. Moreover, we are the very sacrifice being offered unto GOD according to the 12th chapter of the letter to the Romans. Therefore the rule still applies in that, the LORD sets us on fire as sacrifices and we sustain the fire as the priests that we are.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "20",
        date: "2025-12-22",
        displayDate: "December 22, 2025",
        title: "DUST & ASHES 20",
        paragraphs: [
            "We continue musing on the mysteries that unraveled on the day of Pentecost. The day when the disciples of the LORD Jesus were set on fire.",
            "These are the disciples who when Jesus was being led to be crucified fled for their lives. These are the disciples of whom one of them _ Peter, three times denied Jesus because of fear. They hid themselves from the public because of the fear for the effects of darkness that ruled in that dispensation.",
            "Immediately they received the Holy Spirit and fire, the man that denied Jesus three times stood BOLDLY and began to undo the doings of darkness.",
            "In one day, this man made the kingdom of darkness to suffer loss of souls in thousands. Where did the fear go? Fire had rested and light was now exuding from Peter. Peter too had become a burning and shining light."
        ],
        takeaway: "This is the story of every man that partakes of the baptism of the Holy Spirit and fire. Darkness and its cruel attacks on men must always surrender in the face of light which is a product of a burning.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "19",
        date: "2025-12-21",
        displayDate: "December 21, 2025",
        title: "DUST & ASHES 19",
        paragraphs: [
            "We want to shine, we want to burn, yes, where do we get the fire? The LORD Jesus Christ is the administrator of fire. See what the scriptures reveal to us; \"John.1.9 <strong>That (Jesus) was the true Light, which lighteth every man that cometh into the world</strong>.\" It's LORD Jesus that lights men. How does He do it?",
            "This answer is stipulated in another verse, \"Luke.3.16 John answered, saying unto them all, I indeed baptize you with water; but one mightier than I cometh, the latchet of whose shoes I am not worthy to unloose: <strong>He shall baptize you with the Holy Ghost and with fire</strong>:\"",
            "The LORD Jesus has a baptism that He gives to willing men. It's the baptism of the Holy Ghost and FIRE. Any man that would carry fire must first come to Jesus, submit to His Lordship and stay with Him.",
            "Staying with the LORD is what is oftenly referred to as TARRYING. The earliest church was gathering in the upper room when the day of the pentecost was fully come. This was in obedience to the Lord's command in Luke 24:49 <em>but <strong>tarry ye in the city of Jerusalem, until ye be endued with power from on high</strong>.</em>"
        ],
        takeaway: "On that pentecost morning, when the Holy Ghost came, they were also baptized by fire. There was a sign, yes, cloven tongues of fire rested on them. It was Jesus lighting men. It was the LORD setting men on fire. Yes, it was the baptism of the Holy Ghost and fire whose administrator is the LORD Jesus.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "18",
        date: "2025-12-20",
        displayDate: "December 20, 2025",
        title: "DUST & ASHES 18",
        paragraphs: [
            "In such a dark world, there's no way one can carry light and go unnoticed. When the LORD Jesus was giving the testimony of John the Baptist, He said that he was \"<strong>a burning and shining light</strong> (John 5:35) ...\". That is why men left their cities and journeyed into the wilderness to see him preaching the gospel of the Kingdom.",
            "Remember, the same John said he was not <strong>THE</strong> light but he only came to bear witness to The Light (Jesus). And Jesus says he (John) was a burning and shining light. Meaning, <strong>the way we witness for the LORD is by shining the light</strong>.",
            "We are not witnesses until we are able to shine the light of the LORD to the world. Witnesses are not just people with ability to display the gifts of the Holy Spirit. For instance, Prophet Isaiah was prophesying yet it's later in his ministry that he became a witness. It was after the encounter where he received the administration of fire."
        ],
        takeaway: "From this instance and from the testament of the LORD about John, we see that <strong>the prerequisite for shining is burning</strong>. If we will shine in this dark world, then we must subscribe ourselves as recipients of fire.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "17",
        date: "2025-12-19",
        displayDate: "December 19, 2025",
        title: "DUST & ASHES 17",
        paragraphs: [
            "Men that will deliver others from the domain of darkness are those who are indeed the light of the world. Men that are lights are men that are flames of fire, we can call them, \"the burning ones\".",
            "Remember what we established in prior writings; Our GOD is a consuming fire and if we are indeed His children, bearing His image then we too must be burning ones. In James 1:17, we see God being called \"the Father of lights\"; we are those lights because we are His children.",
            "Have you ever wondered where the unapproachable light that God dwells in, comes from? It comes from the intensity of the fire He carries, He is the consuming fire.",
            "The intensity of your fire determines how much light you'll exude and thus how much darkness you'll overcome."
        ],
        takeaway: "Before you can become a light of the world, you must be a flame of fire.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "16",
        date: "2025-12-18",
        displayDate: "December 18, 2025",
        title: "DUST & ASHES 16",
        paragraphs: [
            "In dungeons men are in despair and anguish of the numbing darkness. There's no vision and thus no hope for their liberty. Some have accepted the subjugation of darkness, others are tired of it and their hope is that one amongst them will emerge a light and there are those that hate darkness, and even though they are in it, they are in pursuit of the protocols of getting this light.",
            "Their daily cry to God has a certain Psalm in rhapsody; \"Psalm.74.20 <em>Have respect unto the covenant: for the dark places of the earth are full of the habitations of cruelty</em>.\" They have seen the cruelty of darkness and they are calling on God to remember His covenant.",
            "This is the covenant of GOD, \"Let us make man in our image, after our own likeness, and let them have dominion...\". Their call for God to grant them dominion, is a call to be made lights.",
            "How does light come to be? There must be a combustion, there must be a burning. This reality carries us to another covenant of GOD that directly relates to the first; \"Hebrews.1.7 <em>And of the angels he saith, Who maketh his angels spirits, and his ministers a flame of fire</em>.\""
        ],
        takeaway: "The only time light can come from an object is when it is burning. If man will become a light in the world, then GOD has to make man a flame of fire.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "15",
        date: "2025-12-17",
        displayDate: "December 17, 2025",
        title: "DUST & ASHES 15",
        paragraphs: [
            "In prior episodes we have seen the torment of darkness. We have acknowledged that darkness is already evident in territories and its adverse effects can be seen on men. GOD's intention was and still is that man should exert dominion on earth. If this is going to be possible then as the LORD Jesus was the light, every man too should be a light. Nothing else discomfits darkness but light.",
            "The LORD Jesus spoke in the gospels saying, \"as long as I'm in the world, I am the light of the world.\" He didn't end there, He went on to affirm to the believers that this reality was not only exclusive to Him but to them also. So He said the following;"
        ],
        takeaway: "Matthew.5.14 <em>Ye are the light of the world. A city that is set on an hill cannot be hid</em>. As the LORD was the light of the world while He walked the earth, likewise we are the light of the world. Meaning as he discomfited darkness, every man that dares to believe in Him will likewise do damage to darkness.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "14",
        date: "2025-12-16",
        displayDate: "December 16, 2025",
        title: "DUST & ASHES 14",
        paragraphs: [
            "Darkness is powerful as long as light is missing. When darkness is upon a territory, and gross darkness upon its inhabitants, men begin to get comfortable with the operations of darkness. That's why Zabulon and Naphthalim were called the region and shadow of death yet people sat in them. It means, the operations of death were in motion amongst them.",
            "See afflictions, sickness, fights, betrayals, witchcrafts, premature deaths, poverty, constant conflicts, multitude of sins and so on, are all a sign that darkness is at work.",
            "Meanwhile some men look at the work of darkness and they see no issue with them because they are likewise in darkness. A certain family proudly professes that \"asthma is our disease\", another one says, \"for us education is not our calling\".",
            "There are places sin is normal that if you don't sin men are surprised. They are victims of darkness. That's what darkness does to a territory and hence to its people."
        ],
        takeaway: "The only cure is to come as Light.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "13",
        date: "2025-12-15",
        displayDate: "December 15, 2025",
        title: "DUST & ASHES 13",
        paragraphs: [
            "Jesus Christ, when introduced by Apostle John, one of the names He was called was THE LIGHT. Prophet John the Baptist came from heaven and his purpose was to bear witness of THE LIGHT.",
            "This explains why the LORD lived a life of invincibility. No orchestration of darkness could thrive in His presence. Darkness, no matter how gross will always bow to light.",
            "When the Lord started His ministry, what announced Him was light. In His majestic entry, see what was said of Him; \"Matthew.4.15 - The land of Zabulon, and the land of Nephthalim, by the way of the sea, beyond Jordan, Galilee of the Gentiles; 16 - <em>The people which sat in darkness saw great light; and to them which sat in the region and shadow of death light is sprung up</em>.\"",
            "There were many men in His time, yet Zabulon was in darkness. Preachers were busy in the Synagogue, yet darkness was the atmosphere of Naphthalim. They were doing their religious duties yet they sat in the region of the shadow of death comfortably. The first time these regions saw light was when the LORD Jesus showed up."
        ],
        takeaway: "The life of Jesus Christ became a testament of the helplessness of darkness in the face of light.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "12",
        date: "2025-12-14",
        displayDate: "December 14, 2025",
        title: "DUST & ASHES 12",
        paragraphs: [
            "The vicious coup that was witnessed in heaven eons ago, saw the culprit behind it and his accomplices thrown down on earth. The scriptures tell us, \"no place was found for them again in heaven\".",
            "It didn't end there, caution was given to men in the words of an angel saying; \"Revelations.12.12 ... <em>Woe to the inhabiters of the earth and of the sea! for the devil is come down unto you, having great wrath, because he knoweth that he hath but a short time</em>.\"",
            "When he came, he established a kingdom which is known as the kingdom of darkness. The prophecy of the prophet Isaiah comes into play that darkness will cover the earth and gross darkness the people. The intent of the world system is in such a way that every man that subscribes to its ordinances will walk in perpetual darkness.",
            "In darkness there's no direction. People easily stumble in it. In darkness people can easily be deceived. In darkness it's possible to interpret things wrongly. When the abductors have a person in their custody, they lock him or her in a dark room, because in darkness there's fear, in darkness, there's torment.",
            "No wonder the Psalmist says, \"weeping may endure for a night, but joy comes in the morning\". In the night, darkness rules, thus the afflictions that cause men to weep."
        ],
        takeaway: "That is why, for man to reign on earth, he must be equipped with light. It's only light that shines in darkness and darkness comprehends it not.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "11",
        date: "2025-12-13",
        displayDate: "December 13, 2025",
        title: "DUST & ASHES 11",
        paragraphs: [
            "It's God's will that we'll exert dominion in the world even as we remain alien to it. Our dust dimension must be well taken care of because it is what makes man a legal occupant on earth. In Hebrews 10:5 we see a statement \"...a body hast thou prepared me...\". Notice there's \"body\" then there's \"me\".",
            "Many men only regard the body and ignore the existence of \"me\". It is necessary to live by bread, but it is wrong to live by bread ALONE. Man shall not live by bread alone but by every Word that proceeds from GOD. While nourishing the body, man should be living out his very essence which made the preparation of that body necessary.",
            "Do you know where the seat of man is according to GOD? See;<br>Ephesians 2:6 And hath raised us up together, and <em>made us sit together in heavenly places in Christ Jesus</em>. Your real seat o man is not in your furnished office, but in heavenly places.",
            "Do you know your real residence? Maybe in your mansion, right? Let's see;<br>Colossians 3:3 <em>For you died(in Christ) and your life is NOW hid with Christ in GOD.</em>",
            "If man knew that he is more than dust, he would live his life on earth with such dominion without seeking to belong to the world and its validation."
        ],
        takeaway: "O man, there's a Spirit in man. Awake, Awake.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "10",
        date: "2025-12-12",
        displayDate: "December 12, 2025",
        title: "DUST & ASHES 10",
        paragraphs: [
            "When you want to know the level of someone, look at who is fighting him. Apostle Paul helps us get a glimpse of the wars of mankind in his Epistle to the Ephesians.",
            "Ephesians 6:10 <em>For we wrestle not against flesh and blood, but against principalities, against powers, against rulers of the darkness of this world, against spiritual wickedness in high places.</em>",
            "The battle of man is not flesh and blood. Meaning the real enemy of man is not earthly. The enemy of man cannot be fought by intellect and best of ammunitions. These can only fight flesh and blood, unfortunately the nature of these enemies defy all these weapons.",
            "Should we say that this is unfair for man? How can the enemies of man be celestial and expect man to wrestle with them? It's unfair, right? No, not at all. Man is more than dust, yes, man can traffic the spiritual realm and contend from that height.",
            "The scriptures gave an emphasis that the weapons of our warfare are not carnal... If they are not carnal, where will man get them to fight his battles? It's until he embraces his spiritual dimensions. The man of dust is a dead man on arrival in the warfares of mankind. No wonder many are in strange captivities.",
            "While principalities are eying man, while great spiritual entities are envying man, man's own pride is that his IQ is greater than that of a chimpanzee. See, a wise scientist believes the only difference between man and goat is that man's IQ is high."
        ],
        takeaway: "O man of dust...",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "09",
        date: "2025-12-11",
        displayDate: "December 11, 2025",
        title: "DUST & ASHES 09",
        paragraphs: [
            "The LORD Jesus prayed for His disciples of whom we are, according to the records of Apostle John the beloved. In the prayer He says that \"<em>even though we are in the world, we are not of the world</em>\". He further states that the world is characterized by evil and this agrees with another Epistle that plainly says, \"<em>the whole world lies in wickedness</em>\".",
            "How will man now be in the world and be immune to the evil of the world? How will man escape from the atrocities of the prince of this world? It is only as this man lives in the world from the Spirit.",
            "After the fall of man in the garden of Eden, GOD judged the serpent and one of the things He said to the serpent was, \"<em>dust shalt thou eat all days of thy life</em>.\"",
            "The dust eater is the prince of the world. He is the very mind behind the world system that we are IN but should not be OF. What will happen to man if he only lives as man of dust?",
            "Apostle Peter brought an admonition that we ought to be vigilant because the devil, as a roaring lion is moving about looking for whom he may devour. The devil devours on dust. He cannot eat every man and that's why he's searching. He cannot feed on the man full of the spirit even though he has a dust dimension, but he feeds on a man whose all existence is captured in dust."
        ],
        takeaway: "Man o man, man of dust, you are a meal on the serpent's menu.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "08",
        date: "2025-12-10",
        displayDate: "December 10, 2025",
        title: "DUST & ASHES 08",
        paragraphs: [
            "A man who has decided to confine himself to the dust dimension can be compared to someone with a VISA to travel the nations but intentionally refuses to use it. How many marvelous things are at the disposal of this man to explore yet he chooses to immobilize himself.",
            "The advantage of man is in the spirit because that's where man traces his true origin. Carnality is the system that defines the man of dust. It means the man is sense based. He moves by senses, meaning what convicts him is what he sees, smells, feels, hears and tastes. That's why most of them come to the point of atheism.",
            "They cannot see GOD so they can't believe. Faith is an impossibility to them, so they boast in doubt. Unfortunately for man of dust, a carnal mind is enmity with GOD and without faith, no man can please God."
        ],
        takeaway: "A man of dust, a carnal man has unknowingly made himself an enemy if his Maker.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "07",
        date: "2025-12-09",
        displayDate: "December 9, 2025",
        title: "DUST & ASHES 07",
        paragraphs: [
            "The Apostle of Christ wrote this;<br>\"1Corinthians.15.40 There are also <strong>celestial bodies</strong>, and bodies <strong>terrestrial</strong>: but the glory of the celestial is one, and the glory of the terrestrial is another.\"",
            "The words of the LORD Jesus gives emphasis on this reality when He says, \"He that comes from ABOVE is above all: he that is of the EARTH is earthly...\".",
            "Man can decide to remain earthly and never mind the things of the spirit. This man can have fame, money, great titles, and thrive on earth, yet lack a reputation in heaven. The parable of the rich man and Lazarus explains this better.",
            "The rich man was a terrestrial being, and he had glory, yet his glory could not go behind the doors of the great divide. The glory of the terrestrial can not compare with the glory of the celestial.",
            "It's possible to look at someone who has nothing to do with God doing well on earth and call it glory. Yes, it's only glory on earth but sustains no weight in the Spirit. Again, God has weaved in man ability to be both terrestrially and celestially glorious."
        ],
        takeaway: "However the word remains true, \"He that comes/operates from above(the spirit) is above all.\" Man is not just dust.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "06",
        date: "2025-12-08",
        displayDate: "December 8, 2025",
        title: "DUST & ASHES 06",
        paragraphs: [
            "Man is the only creation of GOD that has legality to operate both in the physical realm and the spiritual realm. Since the Creator is domiciled in the Spirit, man has to live on earth from the Spirit.",
            "Looking at the LORD Jesus the perfect example, He said He can do nothing except that which He sees the Father do. In the prayer He taught us, there's a very striking prayer, \"your (God's) will be done on earth as it is in heaven.",
            "The reason why GOD gave man this privilege to legally explore both realms is because He had a Will. And this will could only happen once His Kingdom has come. Man is the enforcer of this eternal agenda.",
            "How then will man engender the Kingdom of God, and do the will of GOD on earth if doesn't operate from the realm where GOD is? It means the efficacy of a man's operation on earth depends on how far he is in the Spirit.",
            "In John 3:13; Prophet John says \"And no man has ascended up to heaven, but He that came down from heaven, even the Son of man which IS in heaven.\" At the time John was making this statement, LORD Jesus was already on earth yet he says \"the Son of man which \"IS\" not \"was\" in heaven\". The LORD was living on earth from heaven.",
            "This was not only peculiar to the LORD Jesus but to every man. We saw men like John making statements like, \"I was in the spirit on the Lord's day...\"."
        ],
        takeaway: "Man can choose to remain earthly as dust. This is solely at his own discretion.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "05",
        date: "2025-12-07",
        displayDate: "December 7, 2025",
        title: "DUST & ASHES 05",
        paragraphs: [
            "The man that will have rule in the physical realm is a man that has the life of GOD. The rest of creation knows how to identify men that carry this life of glory.",
            "When God was setting the ordinances, creation was bound to submit to men. Yes, men but not men of dust, rather, men that carry the image and the likeness of GOD.",
            "These are men who are identified as the Sons of GOD. Sons of GOD are gods. Remember when Jesus said He is the Son of GOD? The Jews called Him blasphemous, that He had made Himself equal with GOD. They didn't know that that's what really man is meant to be_ Sons of GOD.",
            "It's written in the Epistle to the Romans that creation is in earnest expectation for the manifestation of the Sons of GOD. When the LORD came on earth, creation served Him with honor.",
            "Water couldn't drown Him. Storms heard Him. Food multiplied when He required. Water manufactured itself to wine. Because a Son of God, a man that carried the image and the likeness of GOD, Him that bore the life of God and hence His glory was walking on earth.",
            "Creation rebels men of dust. A lion sees a man and it sees a meal. A hen can decide to chase a forty year old lady violently and the lady will actually run."
        ],
        takeaway: "Creation is just bearing witness that this man is their mates. As far as creation is concerned, this kind of man is also dust like them.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "04",
        date: "2025-12-06",
        displayDate: "December 6, 2025",
        title: "DUST & ASHES 04",
        paragraphs: [
            "When GOD told Adam that if he ate of the tree of the knowledge of good and evil he would die, that death referred to the loss of the life of God.",
            "The totality of the life of GOD is what is the glory of GOD. Apostle Paul goes on to speak to the Roman church that, \"All have sinned and fallen short of the GLORY of GOD.\" In other words, a man that has no glory of God, has lost the life of God and that is who is regarded dead in spiritual vocabulary. He is only dust.",
            "That's why what the Lord Jesus came to give to man was not just forgiveness of sins, but the life of GOD which is called EVERLASTING LIFE. John the Apostle writes, \"For God so loved the world that He gave His only begotten Son that whosoever believeth in Him should not perish but have everlasting life\".",
            "Some think that Everlasting life is a life without an end. If it was so then even those in hell have it because they continue forever in torments. Everlasting life in this regard is God's life.",
            "Some believe that everlasting life begins when a man's life ends on earth. No, it's not so. Everlasting life begins when a man believes and receives the LORD Jesus Christ.",
            "It's God's desire that we will be restored to the life we lost, to the glory we had. After the fall, mankind is born biologically as dust but there is a mystery called BEING BORN AGAIN, not of the will of man but of the will of the Spirit."
        ],
        takeaway: "This is open to every man. WHOSOEVER believes... Remaining as dust is now nothing but a person's choice.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "03",
        date: "2025-12-05",
        displayDate: "December 5, 2025",
        title: "DUST & ASHES 03",
        paragraphs: [
            "In the beginning God made the heavens and the earth. GOD being the ultimate ruler chose to govern over the heavenly realm and He made His own kind whom He named man to rule the earth realm. Man was God's extension on earth, that is why He made man in His image and after His own likeness. The intention of GOD was that as man rules on earth it's as good as Himself. So the psalmist says; \"I have said, ye are gods; and all of you are children of the Most High\".",
            "It is written \"that which is born of the flesh is flesh and that which is born of spirit is spirit.\" God is spirit and so if we are His children, we are gods.",
            "Of course the devil and his cohorts fell on earth, destroyed the foundations and so when Adam came, darkness was upon the face of the deep. This however was not a disadvantage to him because he had the very life of GOD.",
            "Eve didn't know that man was already a god and so she bowed to the serpent desiring to be what she already was. And man lost this life."
        ],
        takeaway: "Death is when the only component of a man that is alive is dust. Before physical eyes, that man is alive but in the eyes of spirits, he's dead.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "02",
        date: "2025-12-04",
        displayDate: "December 4, 2025",
        title: "DUST & ASHES 02",
        paragraphs: [
            "There are men that all their pursuit in life is what animals too are looking for.",
            "See a Rooster. He wakes up in the morning and crows to announce his pride, then goes out early to look for food and at around midday he is seen running after girlfriend-hens.",
            "You'll see him digging the ground so diligently with his tendons as though looking for a treasure yet all he's looking for is food. He pursues food so much that if he's to be killed they use grains to attract him to the slaughter house.",
            "He loves pleasure so much, that he can accompany hens to the henhouse just to prove he's a man and many times he becomes a meal in the neighborhood. If he escapes, in the evening he returns with a full gizzard waiting for the next day to repeat the cycle again.",
            "This is the story of all animals be it goats or lions. All they live for is self and pleasure."
        ],
        takeaway: "Unfortunately there are men who have aligned to this pattern of life. It's a sign they've decided to only live as dust even though within them is a potential to live like the divine.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUST & ASHES",
        number: "01",
        date: "2025-12-03",
        displayDate: "December 3, 2025",
        title: "DUST & ASHES 01",
        paragraphs: [
            "When He began creating different components of the earth realm, GOD called every creation from different elements. These elements are what every creation would rely on for survival. If the element fails, the creation that came from it is bound to fail.",
            "The beasts came from the earth, and that is why as the earth degrades many species of animals continue to go into extinction. The aquatic life was created from the waters. Every time water is hurt, every creation of its kind is injured.",
            "The element involved in the creation of man was GOD Himself. GOD being a Spirit, it means man is first a spirit and for him to exist in the physical domain, he needed a physical body. This body is what came from the dust.",
            "The cattle in the fields, the beasts in the wilderness are all made of dust. Man would be like one of them but the Spirit component is what makes man superior from every other creation.",
            "Meanwhile, a man who is without the spirit can still do activities but all that he is is DUST. GOD is also called THE CONSUMING fire. That's why the other dimension of man GOD makes is \"Flames of Fire\". GOD is a burning one and if truly man came from Him, then he too, should be a burning one."
        ],
        takeaway: "When man loses the Spirit life, and when a minister loses fire, then he is DUST and ASHES.",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "13",
        date: "2025-12-02",
        displayDate: "December 2, 2025",
        title: "DUAL CITIZENSHIP 13",
        paragraphs: [
            "<em>(Epistle to Sons and Daughters of Zion of the Church in the 21st Century)</em>",
            "There's a lamentation against the children of Zion in the 21st Century. \"Don't you know that you are the light of the world? Have you so soon forgotten that you are the salt of the earth? Did you forget the wise words of the son of King David, \"Son if sinners entice thee do not consent\"?\"",
            "How have the mighty fallen? Light is now envying darkness. Babylon used to copy things from Zion, and now it's vice versa.",
            "Remember the tears of the fathers when they sat by the banks of the river of Babylon. Their captors asked of them one of the songs of Zion and they wept saying, \"How will we sing the songs of the LORD in a foreign land?\"",
            "Today it's the Church desiring the sounds of Babylon. They want their dances on the pulpit. The daughters of Zion want the apparels made by the tailors of Babylon.",
            "The righteous is now envying the wicked. When asked, they say, \"how will we win them if we don't bring them to church, and how will we bring them to church if we don't import Babylon here?\"",
            "Now the church is forcing a marriage that can never work between Babylon and Zion. Instead of winning those in Babylon, many Zionists now look like Babylon.",
            "You that began in the spirit, how come you're ending in the flesh?"
        ],
        takeaway: "Choose today, if you are for Zion or for Babylon and stick to it. Me and all that God has given to me, choose to register as citizens of Zion. The end of my Epistle ✍🏼",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "12",
        date: "2025-12-01",
        displayDate: "December 1, 2025",
        title: "DUAL CITIZENSHIP 12",
        paragraphs: [
            "<em>(Epistle to Sons and Daughters of Zion of the Church in the 21st Century)</em>",
            "The kingdom of Babylon sustains an ancient name_ kingdom of darkness. The way Babylon rules is by casting darkness on a territory and hence to its people. So a Prophet sent from God spoke saying, \"Darkness shall cover the earth and gross darkness the people...\".",
            "It is this darkness that makes men not to see the glory of Zion. When darkness rests upon a people they can call evil good and good evil. With all the impending dangers of evil, a man under the spell of darkness cannot perceive anything. There are those who are too darkened that they defend evil, the very thing that's killing and destroying them.",
            "The prophet did not end there, he said to the Zionists, \"Arise and shine for your light has come...\". The greatest weapon in the hand of a Zionist is light. Babylon knows that light shines in darkness and darkness comprehends it not.",
            "The church of the 21st century has left light they're trying to device new strategies to discomfit darkness. Some believe that to save those in darkness you must be like them first. Now the church is embracing darkness as a strategy to win those in darkness, not knowing that a blind cannot lead the blind.",
            "The standard has been lowered, the light has been dimmed and the excuse is, \"how will we win those in darkness if we can't blend into their very darkness\".",
            "An stern warning comes from Zion, \"Come ye out from among them, and be ye separate and I'll receive you.\". Once you lose your light, you're for darkness and thus sustains no capacity to bring anyone into light."
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "11",
        date: "2025-11-30",
        displayDate: "November 30, 2025",
        title: "DUAL CITIZENSHIP 11",
        paragraphs: [
            "<em>(Epistle to Sons and Daughters of Zion of the church in the 21st Century)</em>",
            "Everything was made by God and without Him was nothing made that is made. He is the real source of all existence. Without GOD nothing would exist. This is GOD even the LORD of Zion.",
            "Real glory, real dominion, real power, real miracles, real breakthroughs are in Zion. Babylon is a master in counterfeiting the realities of Zion. They cannot come up with anything except they copy from Zion.",
            "Unfortunately, the Zionists who are in the superior realm are blind to what they have and are eying the fake version Babylon is displaying. It is sad how that children of Zion don't know the earth and it's fullness thereof belongs to their Father, so they journey into Babylon to try and acquire by costly bargains what they are rightfully heirs of.",
            "A Zionist in the 21st century church doesn't know that silver and gold belongs to his Father, so he is seen with a purse going downhill to Babylon to beg for money in the exchange of his own soul.",
            "So the cry of the LORD of Zion echoes from the Holy mountains into the hollow valleys; \"What shall it profit a man to gain the whole world and lose his own soul?\""
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "10",
        date: "2025-11-29",
        displayDate: "November 29, 2025",
        title: "DUAL CITIZENSHIP 10",
        paragraphs: [
            "Man has for ages failed to believe and open his eyes to the fact that the merchandise of Babylon which are at display are just but a trap. Every seemingly good thing has a price tag and the price on it is souls of men.",
            "The aim of the ruler of Babylon remains threefold; stealing, killing and destroying. The end of accepting or partaking of any of the advertised commodities no matter how good it seemed at the window shopping stand; is loss, death and destruction.",
            "The LORD of Zion came to bail out everyone from the clutches of the world system. He went through the painful process to emancipate men from the deepest dungeons of corruption. All this was to the end that every man would partake of life eternal, the life of GOD Himself.",
            "Would you rather kiss the hand of the king of Babylon and enter eternal damnation or should you rather run into the open embrace of the LORD Jesus and enjoy eternal life?",
            "The question seems simple but the wisest of men on earth have failed to get a suitable response. So the LORD to help man in decision making said, \"Before you are death and life, choose life\". A question with multiple choices and the right choice is identified, yet many insist that the wrong choice should be right."
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "09",
        date: "2025-11-28",
        displayDate: "November 28, 2025",
        title: "DUAL CITIZENSHIP 09",
        paragraphs: [
            "The three arms of government in Babylon are; the lust of the eyes, the lust of the flesh and the pride of life. They are what forms a conjoined system called THE WORLD.",
            "Everyday Babylon works towards inventing things that are pleasant to the eyes. They recommend commodities that are aimed at gratifying the flesh. And they are committed to boosting a man's ego and pride.",
            "Babylon is a master in the sales and marketing department. Their advertising skills and equipment are advanced. They ensure that everyday, atleast an advertisement from them will capture the attention of every man. The goal is to make man crave for the goodies of Babylon and truly many have seen and many have followed.",
            "That is why the LORD of Zion said, \"whoever loves the world and anything in it, has no love of the Father\". And knowing that Babylon wants to introduce new things, new trends, new fashions everyday, Zion made a public statement, \"And be ye not conformed to the patterns of this world...\".",
            "As long as a man is in alignment with the movements of the world and as long as he or she is moved by what governs the world, that person is a citizen in Babylon."
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "08",
        date: "2025-11-27",
        displayDate: "November 27, 2025",
        title: "DUAL CITIZENSHIP 08",
        paragraphs: [
            "The LORD is a just Rewarder, rewarding men according to their deeds. However there's such a labour that is called VAIN. As much as it is labour, Zion is not obliged to render a reward for it.",
            "This happens when men begin to engage in the service to GOD, yet they are besides GOD. Metaphorically speaking, these are they that in the day are seen toiling in the vineyard of the LORD, but in the evening they return to their habitation in Babylon.",
            "When men look at them they truly deserve a reward but He that sees in the secret know that the labour was in vain. There are those that built houses for GOD yet without GOD, they watched over cities yet paid allegiance to another civilization. They truly laboured but in Vain.",
            "Forcing dual Citizenship only wearies down a man and is a ground that breeds disappointment. Before labour, men are required to register their names in that book in Zion.",
            "As long as one is in Zion, the LORD says, \"I know you by name...\". But when one laboured in Zion while having pseudo affairs in Babylon, in the day of the reward, the LORD of Zion will release a painful decree saying;",
            "\"Depart from me ye workers of iniquity, I knew you not...\"."
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "07",
        date: "2025-11-26",
        displayDate: "November 26, 2025",
        title: "DUAL CITIZENSHIP 07",
        paragraphs: [
            "It's one thing to acquire citizenship and it's another to maintain it. It is very easy to maintain citizenship in Babylon than it is in Zion.",
            "Zion requires that its citizens be completely divorced from anything in Babylon. There's no provision for compromise in Zion. The King gave a command which is first of All. He said, \"You shall have No OTHER god except me...\", He added by saying, \"My name is JEALOUS (Qanna)\". Loyalty is non-negotiable in Zion.",
            "On the other hand, the devil is not \"strict\". As long as someone is living in Babylon, even if he or she behaves like a Zionist, he doesn't care. He already knows that once a man is not loyal to the king of Zion, that man is tagged LUKEWARM.",
            "Lukewarm citizens don't know but they are a set of Babylonians who have a right to practice what Zionists do. So, you'll find a man very committed on Sunday and on Monday he or she is nothing like Jesus.",
            "On Sunday, like a devoted Zionist, he will be playing songs of Zion, but on Monday he has switched to playing sensual songs from Babylon's renown studios of moral corruption.",
            "GOD doesn't strive for the lukewarm, He says, \"I will spit them out\", in other terms, He allows them belong to the Kingdom they crave which is Babylon."
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "06",
        date: "2025-11-25",
        displayDate: "November 25, 2025",
        title: "DUAL CITIZENSHIP 06",
        paragraphs: [
            "Citizenship in either kingdoms can be lost. A citizen can choose to denounce his or her citizenship and acquire a new one. Again, no single man can belong to both kingdoms at the same time.",
            "There has always been a tough unending war, the kings in both kingdoms trying to win the citizens of another. While Zion fights by TRUTH, Babylon fights by LIES, also called DECEPTION.",
            "A Babylonian that encounters the Truth, more often than not changes their citizenship. Truth is a powerful missile that Babylon dreads. The LORD Jesus said, \"They will know the truth and the truth shall set them free\". There are set of generals called Evangelists that Zion dispatches equipped with truth and they cause havoc in Babylon, coming out with many of their citizens.",
            "Babylon too isn't asleep. Their lord speaks a language called lies and he's a master of seduction. For ages he has learnt how to take captive men without necessarily showing them that they're being taken into slavery. This devil is so skilled that at times when facing the citizens of Zion, he uses the constitution of Zion to convince them that Babylon is one with Zion.",
            "Many wise have fallen into his tricks. He knows what to display before men and with much wiles lures them into his own kingdom. Of course at the end of it all, men that end in Babylon know that they subscribed to lies."
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "05",
        date: "2025-11-24",
        displayDate: "November 24, 2025",
        title: "DUAL CITIZENSHIP 05",
        paragraphs: [
            "Citizenship in Zion and in Babylon is not acquired by birth but by choice. That one's father is a bishop in Zion, doesn't automatically confer Citizenship to him or her. To be a citizen in Zion, SALVATION is the due process, which comes by believing in the LORD Jesus Christ and confessing that He lived in the flesh, died for the sins of mankind and resurrected for man's justification. This is what qualifies men for an Identification card in Zion whose signature is that of Christ and a unique fingerprint of the blood of the Lamb that was slain (Jesus).",
            "On the other hand, Babylonians don't need to do much. They only need to rebel against GOD and His Son, Jesus Christ. As long as one doesn't believe in Christ Jesus as the Son of GOD, that person is welcome to Babylon. Their own identification card is signed by SELF and bears the fingerprint of the anti-christ.",
            "It is all by choice. Infact in Zion when someone decides to follow the due process of Salvation, they tag him or her; BORN AGAIN, meaning according to Zion the first birth did not mean anything to the Kingdom as of yet."
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "04",
        date: "2025-11-23",
        displayDate: "November 23, 2025",
        title: "DUAL CITIZENSHIP 04",
        paragraphs: [
            "While the citizen of Zion minds the things that are above, the one in Babylon is obsessed by the things which are beneath.",
            "What moves Zionists are things that are eternal and permanent. So they walk by faith and not by sight. They can rejoice when nothing visible approves for their joy. It is because their gaze is beyond what physical eyes can see.",
            "On the other hand, Babylonians can do everything to acquire what they can see. All their pursuit is for transient, temporal and perishable things. Eternity is far from their view. All their labour is for what can only be captured in the realm of time and can in no way cross the border of eternity.",
            "One from Zion wrote in his Epistle to an early church in Corinth of his conviction saying;<br><em>2Corinthians.4.18 While we look not at the things which are seen, but at the things which are not seen: for the things which are seen are temporal; but the things which are not seen are eternal.</em>"
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "03",
        date: "2025-11-22",
        displayDate: "November 22, 2025",
        title: "DUAL CITIZENSHIP 03",
        paragraphs: [
            "We are citizens of the Kingdom whose master we are slaves of. In Babylon, satan is the lord there while in Zion Jesus Christ is.",
            "Whoever is one's Lord, informs the kingdom one is the subject of. Obedience is what reveals who our Lord is. The one we obey perpetually, whether Christ Jesus or the devil, becomes our Lord.",
            "<em>Romans.6.16 Don't you know that when you offer yourselves to someone to obey him as slaves, you are slaves to the one whom you obey--whether you are slaves to sin, which leads to death, or to obedience, which leads to righteousness?</em>",
            "The LORD of Zion once said to the people following Him;<br><em>Luke.6.46 \"Why do you call me, 'Lord, Lord,' and do not do what I say?</em>",
            "What He was saying is that He's only Lord to those that obey Him. Everyone that doesn't, have another lord and answers to another kingdom."
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "02",
        date: "2025-11-21",
        displayDate: "November 21, 2025",
        title: "DUAL CITIZENSHIP 02",
        paragraphs: [
            "In the spiritual realm, we determine citizenship by the constitution one is abiding by. The constitution of Zion says, \"Walk in the Spirit\", while that of Babylon emphasizes on, \"Gratify the flesh\". A Citizen of Zion walks in the Spirit while that of Babylon in the flesh.",
            "It's possible to go to church as a devout Babylonian and even masquerade as a Zionist in service, but as long as the person's life exudes the works of the flesh, he cannot claim citizenship in Zion.",
            "An emissary was sent from Zion by the name of Paul and he revealed the truth of this clause to the church in Galatia.",
            "Galatians 5:19_23<br><em>19 - Now the works of the flesh are manifest, which are these; Adultery, fornication, uncleanness, lasciviousness, 20 - Idolatry, witchcraft, hatred, variance, emulations, wrath, strife, seditions, heresies, 21 - Envyings, murders, drunkenness, revellings, and such like: of the which I tell you before, as I have also told you in time past, that they which do such things shall not inherit the kingdom of God. 22 - But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, 23 - Meekness, temperance: against such there is no law.</em>",
            "What an elaborate litmus test of our allegiance."
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "DUAL CITIZENSHIP",
        number: "01",
        date: "2025-11-20",
        displayDate: "November 20, 2025",
        title: "DUAL CITIZENSHIP 01",
        paragraphs: [
            "In the physical realm it is possible to assume citizenship in two different countries. It's possible to work in one continent and live in another. This privilege doesn't exist in the spiritual realm.",
            "I have seen wonderful people in Zion trying with all zeal to obtain citizenship in Babylon. They want to work in Zion in the day and at night sleep in Babylon.",
            "The two Kingdoms have never coexisted and there's no hope at all that there's going to be a memorandum of understanding in all ages.",
            "Therefore, it's only possible to belong to one kingdom. This cuts across from kings to subjects, from the rich to the poor, from the esteemed to the obscured. You're either for Zion or for Babylon, there's no common ground."
        ],
        takeaway: "Where is your citizenship?",
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "63",
        date: "2025-08-26",
        displayDate: "August 26, 2025",
        title: "HONOR THY PARENTS",
        paragraphs: [
            "<em>Proverbs.20.20 Whoever curses his father or his mother, his lamp shall be put out in complete darkness.</em>",
            "Our generation has become so familiar with parents that the fifth commandment of HONOUR YOUR FATHER AND MOTHER ... is a difficult one for many. Many people can ARGUE with their parents and in the process use VULGAR LANGUAGE AGAINST THEM to express their ANGER. Use of coarse (vulgar) language is called; CURSING.",
            "Maybe the horrible things you are encountering in your life today are as a result of cursing your parents. If you have talked vulgarly against your parents, do well to ask for forgiveness, else your life will be darkened into perpetuity."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "62",
        date: "2025-08-25",
        displayDate: "August 25, 2025",
        title: "THE INVESTMENT THAT CANNOT FAIL",
        paragraphs: [
            "<em>Proverbs.19.17 He who has pity on the poor lends to the Lord, and that which he has given He will repay to him.</em>",
            "Many businessmen have invested their financial resources in diverse assets expecting returns. Many of these assets however don't pay off because of the dynamics in the economic world. But GOD presents to us an asset which when invested in cannot fail. This asset is called MEN. And not just men but those men who cannot pay you back. They can also be referred to as poor people.",
            "GOD Himself will repay you. He has promised so He will do. Friends develop a culture of helping people in need who cannot repay you. When you do so you'd have lent to God. And I believe the interest must be lucrative."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "61",
        date: "2025-08-24",
        displayDate: "August 24, 2025",
        title: "THE NAME OF THE LORD",
        paragraphs: [
            "<em>Proverbs.18.10 The name of the LORD is a strong tower: the righteous runneth into it, and is safe.</em>",
            "Discovering the name of the LORD and finding your place in it is an advantage to every Christian. The name of the LORD has dimensions and each dimension gives expression to a certain possibility. The name of the LORD is both a substance and a place. That's why we pray \"in the name\" of Jesus Christ. If you have found your place in the name of the LORD your Christian life will become easier."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "60",
        date: "2025-08-23",
        displayDate: "August 23, 2025",
        title: "PAY GOOD WITH MUCH GOOD",
        paragraphs: [
            "<strong>Proverbs.17.13 Whoso rewardeth evil for good, evil shall not depart from his house.</strong>",
            "Has someone ever done you good? Can you recall the number of times people have helped you when you were in trouble? HOW DID YOU PAY THEM BACK?",
            "~Some of you, the people that helped you are the same that you are gossiping. You are calling them names.<br>~There's a day you had no shelter, a stranger took you in but today you're spreading rumours of how bad the man is just because you are independent.<br>~ When you were young your mom washed you, fed you, nursed you but now that you are old you can slap her for your wife.<br>~ Jesus Christ died for you, but today you are sinning more and persecuting His servants.",
            "&gt;&gt;Yes, you are attracting evil into your own house. And NOTE; THAT EVIL SHALL NOT DEPART FROM YOUR HOUSE.<br>Learn to pay good with much good."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "59",
        date: "2025-08-22",
        displayDate: "August 22, 2025",
        title: "STOP LYING",
        paragraphs: [
            "In the kingdom of God, lies are not allowed. This is because God is the truth and there is no lie in Him. What exactly is truth? Truth is the statement of reality or genuine depiction. Other words associated with the word truth include: Faithfulness, reality, correctness, fidelity or accuracy. That means anything different from these or any of these is a lie.",
            "God wants the truth to be told unto the world. The devil has succeeded in telling the world lies. God wants devil's lies to be tackled by the truth. The reason why God sent the truth to this world is because the world is filled with lies. This exactly is the reason why the Lord Jesus Christ sent the Spirit of truth to us to deconstruct the ideology and mentality of lies that the devil constructed in men.",
            "Are you a liar? Please get rid of it. Lie is another name of the devil. The bible says:",
            "<em>John 8:44 \"Ye are of your father the devil, and the lusts of your father ye will do. He was a murderer from the beginning, and abode not in the truth, because there is no truth in him. When he speaketh a lie, he speaketh of his own: for he is a liar, and the father of it.\"</em>"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "58",
        date: "2025-08-21",
        displayDate: "August 21, 2025",
        title: "THE KEY",
        paragraphs: [
            "Proverbs.15.8,29 The sacrifice of the wicked is an abomination, hateful and exceedingly offensive to the Lord, but the prayer of the upright is His delight! The LORD is far from the wicked: but he heareth the prayer of the righteous.",
            "Many people love PRAYER, and many people Pray. Prayer is the KEY, yes, however, the key is useless if you don't reach the door. Some people's prayer is regarded as sin before GOD. The prayer of a man walking in sin _ GOD can't hear that. So before you begin blaming GOD for not answering you, STOP that lying, that lust, that pornography, that greed, that hatred and bitterness _ walk in righteousness and see How effective your prayers will be."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "57",
        date: "2025-08-20",
        displayDate: "August 20, 2025",
        title: "ESCAPING ANGER",
        paragraphs: [
            "The presence of GOD comes with peace. So where there's peace, the devil cannot thrive. However, in anger satan seizes an opportunity to accomplish a lot. People have died, marriages have failed, friendships have ended, ministries have collapsed just because of anger. ONE KEY DRIVER OF ANGER IS WRONG USE OF WORDS.",
            "Some people don't know how to talk. If only you knew how to talk, the people that got angry with you would never have done so. Before you answer someone, examine to see whether your words will arouse anger in the next person, if it will, don't answer.",
            "Proverbs.15.1 A soft answer turneth away wrath: but grievous words stir up anger."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "56",
        date: "2025-08-19",
        displayDate: "August 19, 2025",
        title: "THE MOMENT",
        paragraphs: [
            "<strong>What if it never was it?</strong>",
            "The day you realize that apart from God there's nothing much you are still here for. The day you'll sit and seriously reflect on the number of people who rest in eternal peace and those who die daily and it hits you that you could easily be one of them or ‘you are actually one of them without opportunity’.",
            "When you'll conciously discover the common natural phenomena which for some reason you'd inadvertently turned a blind eye to. That moment when the truth shall surprise you. When you finally look into matters ‘transition’ and realize the speed with which the departed, no matter how influential, are replaced. That moment will definitely come. It is not a matter of if but when.",
            "Good for those whom it will find within the confines of time, matter and space; it will be expedient since the words ‘For me to live is Christ, to die is gain’ may for the first time be said with true meaning and real understanding. It will finally make sense why things are the way they are amidst the present world's confusion.",
            "But woe unto you should it come after the transition. The very thought of it? Dreadful! The maybe previously deemed judgemental phrases including ‘..depart from me ye servant of iniquity, I never knew you’ will have a newer perspective, yes, a fresher one, which you may want to at last embrace but the ‘grace may not be sufficient’. The every morning with which His mercies are new may never come. The endurance of the mourning in the night will be sure but the dawn of joy, I doubt! <em>Either way, it is when you'll realize that the thing you have been chasing all this while was never it!</em>"
        ],
        author: "© Paul Omusila M ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "55",
        date: "2025-08-18",
        displayDate: "August 18, 2025",
        title: "DO THE RIGHT",
        paragraphs: [
            "Many people know Jesus died for us right? It's also worth noting He was tortured, maligned, abused and crucified because of us, we were the reason behind what He went through. It's me and you that took Him to the cross. We sinned and He suffered for it. If you know this you'll appreciate what Jesus did by living for Him.. the only way you can compensate Jesus for dying because of you is by dying to self and to live for Him.",
            "If you still live in sin, you are telling Him, \"sir I don't recognize the sacrifice you made for me. Am not interested in that grace...\". That's why God will be Just to cast some into the lake of fire"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "54",
        date: "2025-08-17",
        displayDate: "August 17, 2025",
        title: "GODLY RELATIONSHIP",
        paragraphs: [
            "There's something about Mary and Joseph that amazes me. These two were betrothed and it was obvious Joseph would marry Mary. Unfortunately Mary began to show signs of pregnancy and Joseph wanted to leave her secretly without ashaming her. Do you know why Joseph wanted to leave her without a second thought? Joseph knew that there was never a possibility that the pregnancy could be his. Yes. He considered that there's only one biological processes by which a zygote can be formed in a woman's womb and he knew that he never did a thing to initiate that process. It took an arch angel to convince him to continue with plans to marry Mary. It's called purity standards. Young people can we be like Joseph. That incase the person you are in a relationship with shows signs of pregnancy you'll definitely know it's not yours because you never fornicated. See, Joseph and Mary showed us that it is possible for the entire city to know you are courting and yet be secretly pure. Friends, in courtship you seek to understand the person you want to settle down with forever, it is not a marriage rehearsal. Don't do in courtship what is to be done in marriage. And if you struggle to keep yourself pure in courtship, I advise you as Apostle Paul advised us, don't burn with passion, marry."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "53",
        date: "2025-08-16",
        displayDate: "August 16, 2025",
        title: "OBEDIENCE",
        paragraphs: [
            "Sometimes the distance between your current state and your desired state is a single obedience. The bridge between lack and abundance is obedience. Your prayer was answered long ago, it's waiting for you to obey for it to manifest. Unfortunately it may take some people ten years to obey and until then nothing will work. Some people who experienced breakthrough at thirty would have experienced it at twenty but they deferred obedience. God will not give you another instruction until you have obeyed the former What we call delay sometimes is our deliberate deferment of an obedience. O Jonah, you might have to stay in the belly of the whale until you are determined to obey. O God I desire to obey you instantaneously. Help me."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "52",
        date: "2025-08-15",
        displayDate: "August 15, 2025",
        title: "STRANGE PRAYER",
        paragraphs: [
            "<em>Proverbs.30.8 - Remove far from me vanity and lies: give me neither poverty nor riches; feed me with food convenient for me: 9 - Lest I be full, and deny thee, and say, Who is the LORD? or lest I be poor, and steal, and take the name of my God in vain.</em>",
            "Most of us always pray for riches. But the question is, if GOD makes you rich, will you remain true to Him? Agur was honest with himself, he knew he would deny GOD. Some of us, God has not allowed us to handle riches because He knows the day you get the millions you'll leave your family and buy useless things for your pleasure, then you'll begin to have multiple affairs, hmm..",
            "Examine your heart bro. Why do you want riches? To compete with your neighbor? Then forget that God will make you rich for such a purpose. You should neither desire poverty because in poverty you'll still sin in the attempt to make ends meet. So pray like Agur that GOD will give you what is content for you."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "51",
        date: "2025-08-14",
        displayDate: "August 14, 2025",
        title: "THE LOVE EXPERIENCE",
        paragraphs: [
            "There's much love in GOD. If we forsake this love now, we will not be able to escape the wrath that awaits the rebellious. The love of God is calling every person despite your current lifestyle. Everyday, God is looking and hoping that somehow you will change and notice how much He loves you. For days, He has sent preachers your way to woo you into the kingdom of light. Unfortunately you've insulted, hated and maligned many of them. <strong>NEVERTHELESS, HE IS STILL WAITING FOR YOU.</strong>",
            "I see Jesus Christ standing at the door of your heart knocking that you may accept Him. But many days you've ignored Him and opened the same heart for damsels and fine guys. You wallow in the mud of immorality and the moment you come out, JESUS CHRIST knocks again.",
            "You've ignored this love for long. Your boyfriend broke your heart, your girlfriend left you empty, alcohol left you with cirrhosis, partying left you broke and beaten, terrorism left you in tears and at the verge of death, but Jesus says, anyone that comes to Him, He can't reject. <strong>LOVE IS CALLING</strong><br><strong>BUT IF YOU IGNORE THIS LOVE WRATH IS COOKING. IF YOU REFUSE MERCY, JUDGEMENT IS COMING.</strong>"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "50",
        date: "2025-08-13",
        displayDate: "August 13, 2025",
        title: "THE WORD",
        paragraphs: [
            "WHAT'S THE POSITION OF THE WORD IN YOUR LIFE?<br>The Word is the manual that guides man as to how he should live. The Word is Jesus Christ and the Holy Spirit reveals to us the Word. The Word is what lightens up our paths and gives life. The Bible is the written Word of God, \"logos\". Some people despise the Word. The moment you begin to preach to them they leave and others use the Word to argue. See this..",
            "Proverbs.13.13 Whoever despises the word and counsel [of God] brings destruction upon himself, but he who [reverently] fears and respects the commandment [of God] is rewarded.",
            "So if you despise the Word, know there are consequences."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "49",
        date: "2025-08-12",
        displayDate: "August 12, 2025",
        title: "PRIDE",
        paragraphs: [
            "One of the things that God hate is PRIDE. Pride is a state of a man's heart. A man that is so full of SELF, is a proud person. A proud man trusts in himself and his own abilities. He regards himself as better than every other person.<br>A proud man cannot SUBMIT to anyone or any authority. A proud man cannot PRAY. A proud person cannot APOLOGIZE. A prod person cannot be ADVISED. A proud person cannot be CORRECTED. A proud person is NEVER WRONG.",
            "But God punishes the proud. A proud man must always fall.",
            "Proverbs.16.5 Every one that is proud in heart is an abomination to the LORD: though hand join in hand, he shall not be unpunished.<br>Proverbs.16.18 Pride goeth before destruction, and an haughty spirit before a fall.",
            "What is the source of your pride? Is it wealth, money, beauty, status, name or fame? If you don't submit these things to GOD, you are at risk of facing God's wrath."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "48",
        date: "2025-08-11",
        displayDate: "August 11, 2025",
        title: "WORDS",
        paragraphs: [
            "The words we speak matter before GOD. That's why our Lord Jesus Christ said, \"for every careless word, we will be judged\". Words carry life. In this chapter people are advised on the correct use of the tongue; Proverbs.10.19 In the multitude of words sin is not lacking, But he who restrains his lips is wise.<br>Yes, you can see that when a man speaks a lot, he is susceptible to sinning. If you are talkative then you probably sin so often.<br>A man of few words is called WISE.",
            "Speak less, speak the right thing, and sometimes even speaking the right thing is unnecessary so in such circumstances keep quiet, and listen more. That's WISDOM."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "47",
        date: "2025-08-10",
        displayDate: "August 10, 2025",
        title: "THE HEART",
        paragraphs: [
            "The heart of a man both refers to an organ and it's also the storehouse of a mans essence. When you see a man's lifestyle, behaviour or code of conduct, he/she is a reflection of what is in the heart.",
            "The words of a man comes from the heart, processed by the mind and spoken by the mouth. So every word a man speaks comes from within (the heart). If a man speaks nasty words, if he behaves wickedly, the problem is the heart. If a man is pure, it's because the heart is pure, but if he's impure it's because so is his heart.",
            "However, the heart is fed. It cannot be bad or good by itself without being fed. What you watch, listen to, touch, or imagine; settles in the heart. And when it's full, the heart will begin to pour it out. Ask anyone that's addicted to sexual immorality for instance masturbation; it began by feeding the heart with sexually arousing content. Unfortunately God sees the heart. What does GOD see in your heart?",
            "Proverbs.4.23 Keep and guard your heart with all vigilance and above all that you guard, for out of it flow the springs of life.",
            "Prayer: Pray to God for Him to create in you a clean and a contrite heart. Because in Matthew 5:8, He says, blessed are the pure at heart for they'll see GOD."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "46",
        date: "2025-08-09",
        displayDate: "August 9, 2025",
        title: "REALITY CHECK",
        paragraphs: [
            "In the Bible, I find a company of leprous people. They're in hunger and where there's food, there's possibility of death. They consult among themselves and they say, \"If we go the Assyrians might kill us, but if we stay we'll still die of hunger, either way there's a possibility of death\", and their verdict was like that of Esther, \"If we perish, we perish\".",
            "Shadrach, Meshach and Abednego have their jobs on the line, they have their physical lives on the line, they have their spiritual lives on the line. Hard decisions. The fire is lit, and it's either they bow to the image or face the fire. They chose to be loyal to God. They chose fore.",
            "Esther went in and found favor with the king. The lepers went and on their account the enemies ran away and there was plenty of food for the nation. Shadrach, Meshach and Abednego got out of the fire untouched. No man that said If I perish I perish really perished.",
            "In our sojourn, there comes a day when one must make hard decisions. Very hard decisions. That hard decision could be the only step you need in order to be ushered into a remarkable season. They're painful but yet they must be made if purpose is to be achieved. This is a reality mankind can't run away from. So like Esther, a day is coming when the only phrase of hope will be \"If I perish, I perish\". Hard decisions.",
            "Lastly, in making these hard decisions, it's impossible to please everyone. Many will be against you, circumstances may be against the decision. Your closest people might be the strong opposers of the decision making process, but if you're bold enough to take the bull by its horns, they'll thank you that the hard decision was worth it."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "45",
        date: "2025-08-08",
        displayDate: "August 8, 2025",
        title: "MARRIAGE",
        paragraphs: [
            "Marriage is an association of two complete human beings; male and female, who agree to come together and walk the journey of purpose and destiny.",
            "Marriage is the coming together of two imperfect souls making a resolve to work towards perfection.",
            "Only successfully single men and women qualify for marriage. Because marriage doesn't cure loneliness, emotional instability and insecurities. It's therefore not worthwhile seeking marriage because of those things."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "44",
        date: "2025-08-07",
        displayDate: "August 7, 2025",
        title: "THANK YOU!",
        paragraphs: [
            "<em>How often do you say it? Does it mean anything to anyone anyways?</em>",
            "As simple as these words are, they carry such a heavy essence. A man whose tongue is not swift to utter these words will look for favour and not see it. Many people do good and they don't expect to be given anything in return but everyone expects you to atleast say something in return and that is, Thank you.",
            "\"Thank you\" opens doors in the future. It convinces men and persuades them to continue doing good. But whenever a \"thank you\" is denied, the future remains uncertain and doors of favour are closed. GOD as well expects us to thank HIM. He says in His Word that even as you pray, do so with thanks giving.",
            "He says even in tough times and good times, thank Him. Jesus did good and expected men to thank GOD.<br>Luke.17.17 - And Jesus answering said, Were there not ten cleansed? but where are the nine?<br>18 - There are not found that returned to give glory to God, save this stranger.<br>If you cannot say thank you, you are risking your relationship with men and moreso with GOD. If you enter someone's house and they give you water, say \"Thank you\".<br>Before asking GOD for prosperity, Thank Him for life."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "43",
        date: "2025-08-06",
        displayDate: "August 6, 2025",
        title: "WISDOM",
        paragraphs: [
            "Often misused, a household term widely known by definition, yet less practised; for the lack of the same.",
            "Wisdom is both a person and a substance. Pursuing the personality of wisdom is what confers its substance to the pursuer.<br>- Wisdom has a voice and cries. The language of wisdom is counsel, instruction and reproof.<br>- Wisdom can be rejected and ignored. Only lovers of Wisdom can carry the substance.<br>- Wisdom can only be found in tranquility, calm and peace. If you ignore wisdom in good days, in bad days he stands far from you.<br>- There's only one road to wisdom. It's called the <strong>fear of God.</strong> The fear of God is hatred of sin.",
            "- Despising the fear of God is despising wisdom.<br>- A man void of wisdom is called a <strong>FOOL.</strong><br><em>Symptoms of a man suffering from foolishness;</em><br>1. Despises wisdom (doesn't fear God/ walks in sin)<br>2. Hates instruction (he's always right/cannot be advised nor corrected)<br>3. Greedy for gain (ready to do evil to gain wealth)",
            "~ Wisdom says; \"if sinners entice you do not consent.\"<br><em>“If you are in a company of 5 fools, you didn't count well, they are 6”</em> ~ Apostle Joshua Selman."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "42",
        date: "2025-08-05",
        displayDate: "August 5, 2025",
        title: "NO PAIN, NO GAIN",
        paragraphs: [
            "It is not every pain that you should run away from. To get into the shape fit for your destiny, you will have to go through the furnace, you'll be chiseled, you'll be subjected to pressure until you become. In all these processes you'll meet pain. Without pain there's no gain. You don't enter Canaan the same day you leave Egypt, there's a wilderness. You don't become prime minister the day you enter Egypt, there is a prison. Daniel, you don't become president in a day, there's a day in the den of lions. Even before our Lord Jesus Christ sat at the right hand of the Father, He had to go through the cross. All these were painful experiences. Many people trying to run away from pain ran away from their destinies. What if Meshach, Shadrach and Abednego for the fear of persecution stopped preaching the gospel? Some have compromised in the attempt to avert pain, and that's how they surrendered their thrones to the adversary. Bro, some pains are blessings in disguise."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "41",
        date: "2025-08-04",
        displayDate: "August 4, 2025",
        title: "WINNING SOULS",
        paragraphs: [
            "Reading the book of Matthew, I saw what Jesus Christ said and I was shocked. Hell is not a place for wicked people alone but also for the good who didn't bear fruit. The world is in crisis. You have to arise.",
            "The vineyard of God is a vast land that even if every man on earth begins to work for Him, no one will be jobless. You're an accountant but you can be God's servant in your organisation. You are a driver and you can make your vehicle a portal of heaven. Just play spiritual songs and sermons and at the end of the journey 2 people will be convicted. In heaven when men are crowned, you'll realize you won 100,000 souls while on the road for those 30 years.",
            "Win souls and not hearts my brother. There's no reward in heaven for men who won many hearts but them that win souls will shine like the stars. If you know how to win hearts, you are crafty like serpent, but if you know how to win souls, you are wise like your father - Lord Jesus Christ."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "40",
        date: "2025-08-03",
        displayDate: "August 3, 2025",
        title: "OOH SOJOURNERS!",
        paragraphs: [
            "I've discovered that most of us think we are going to live forever here on earth. Awake brother. One day others will die, others will Rest In Peace. Our degrees will not stop death, our mansions and cars will be taken by men who never worked for them. We will disappear from the face of the earth, and we will enter eternity. That's when a life without an end begins. Don't be like that rich man who had earthly investments but he had no mansion in heaven because he never there invested there. Lazarus who couldn't afford to carry himself to hospital had a slot in heaven. Yes, in eternity Lazarus was the rich man. Lazarus couldn't afford food on earth but in eternity the rich man couldn't afford even a drop of water. Do you know the days that the rich man enjoyed on earth are nothing compared to what Lazarus has enjoyed since he rested? <strong>Oo look for God.</strong> Hmm, 150 years from now, most of our graves will be flat and even other graves will be dug on top. Yes, your legacy might remain but is your name in the Book of Life?"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "39",
        date: "2025-08-02",
        displayDate: "August 2, 2025",
        title: "THIS TREASURE",
        paragraphs: [
            "There's a very vital and precious resource that is very scarce in our world today. There are some rich people who can't afford it while some poor people have it because it can't be transacted with money.",
            "If a man can steal, if one can engage in corruption, if one can lie against another person, if one can kill, if one can laugh at the tears of others, it means he/she doesn't have this resource.",
            "This commodity is called love. If you love that girl or boy, you can't push him/her to depression by cheating. If you love that man, you'll not sleep with his wife, <strong>no.</strong> You can't break his marriage.",
            "If people loved each other shrines would be empty. Witches would look for other jobs. Unfortunately, even in church there's no love. A lady can walk in hungry and go out dejected while others offer in millions.",
            "So when Christ Jesus was asked the greatest commandment, He said love. My brother, your prayer is noise if you don't know love. Sister, the voice that worships and gossips also; it cannot sing among the angels.",
            "Love is a <strong>verb</strong> not a <strong>noun</strong>. So, it possible to say, \"I love you..\" when you got no idea of what love is...<br>I love you."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "38",
        date: "2025-08-01",
        displayDate: "August 1, 2025",
        title: "RETURN!",
        paragraphs: [
            "<em>‘Home can never be too far for him who is alive’ or even for the metaphorically dead? Yes, what do you think?</em>",
            "It is true you went astray. Maybe you went and promised never to return. Maybe you have done the craziest things. Have you dined and wallowed in the mud with swine? It is true you did wrong. Maybe the world has judged you. Maybe it has condemned you. Have you lost hope and decided to dance your life into oblivion? It is true you disappointed your dad and mom. Maybe your church mates have stopped associating with you. Maybe your pastor has excommunicated you from church. Have you thought that GOD too has disqualified you?",
            "The prodigal son sinned against his father. He went too low to dine with swines. He lost all hope. He thought his father would disown him. But when He returned, the Father ran to embrace him.",
            "GOD is waiting for you to return<br>He will not chase you.<br>He will receive you with joy.<br>Return."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "37",
        date: "2025-07-31",
        displayDate: "July 31, 2025",
        title: "TIK - TOK",
        paragraphs: [
            "My friends, I know you want to change the story of your home. You want your compound to host atleast a parking lot. You desire to see your siblings eating all three meals a day. You want to see your dad in the best suit. That's great but don't forget, <strong>life is a battlefield for souls.</strong>",
            "You are too precious that is why Spirits are after you. GOD is calling for you and satan is deceiving you to have you. Teenagers listen, you belong to the one you sell your soul to; either Jesus Christ or the devil. Today, I'll give you one example; A lady became rich and famous by creating videos of her nudity on tiktok and now she's interviewed to motivate young girls with her \"success\" story. What is there to learn from such a person? Witchcraft or what?",
            "How is such a person even a role model. o fellow youths and teenagers, awake. Don't follow her, it's a trap for your soul. I know she's making millions, she's now a celebrity. Yes, a celebrity, being celebrated by the enemies of God. Tiktok pays her in hundreds of thousands and millions but do you know why? That's how valuable dignity, decency and destiny are and she just sold them so she's paid for her soul. I am not against tiktok, there's much valuable content there. You can create constructive stuff that won't cost your destiny. The Lord Jesus Christ asked; \"what shall it profit a man to gain the whole world and lose his own soul?\""
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "36",
        date: "2025-07-30",
        displayDate: "July 30, 2025",
        title: "WHAT DO YOU EAT?",
        paragraphs: [
            "Every man is a product of what they feed on. In the Bible it is written, \"what enters a man is what comes out of him\". So if someone feeds on junk food, what will come out is junk. A man's behavior, character, attitude and ideologies proceed from what s/he ingests. What do you watch, who do you listen, what do you read? That's why you think, talk, believe and act the way you do. Read healthy books, read the Bible, watch inspirational and educative movies and clips, listen to sermons, listen to spirit filled music; and holiness will come out of you. You are the product of the content you feed your soul with.",
            "<em>\"Can we please just eat and drink anything? After all death is coming, it is inevitable, isn't it?\"</em>"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "35",
        date: "2025-07-29",
        displayDate: "July 29, 2025",
        title: "A MOLEHILL WHICH BECAME A MOUNTAIN",
        paragraphs: [
            "<em>“It is easy to avoid sin than to remedy its effects”</em>",
            "It started as a joke, it began by subtly entertaining the not-so-oftenly called out voices, it was to be but a one-time ‘thrill’ not to ‘let them down’, but oh, Lo and behold!",
            "A constant habit becomes a permanent character.<br>When you entertain small small ill behaviors, they will eventually become strongholds that will require tremendous power and God's mercy to sabotage them.",
            "- Many drunkards began by tasting a little wine. Now they can't leave alcohol even if diagnosed with liver cirrhosis.<br>- Many men and women in harlotry today began by 5 minutes or less of trying sex. Now they can't stop it even if a worst disease befalls them. Many thieves began by stealing negligible things. Now they can't stop stealing even if dragged to prisons and courts.",
            "Many people living in sin today as a way of life, began it by entertaining sins which even didn't appear as sin. Now they've become slaves and ambassadors of what they could never have imagined to be part of.",
            "It is easy to avoid sin than to remedy its effects."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "34",
        date: "2025-07-28",
        displayDate: "July 28, 2025",
        title: "RETURN HOME",
        paragraphs: [
            "If you are tired of that kind of life, you will look for rest. Moving from one drug to the other will not take away distress. Moving from one girl to another will not give you satisfaction. Moving from one guy to another will not cure depression. Moving from one reckless way of life to another is an indication of the fact that you are not yet tired. When you are tired you will seek for rest which is only resident in Jesus Christ. He did not send you away, He is waiting for you right where you left Him. Behold, He calleth; Return home!"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "33",
        date: "2025-07-27",
        displayDate: "July 27, 2025",
        title: "THE COMING IS NIGH",
        paragraphs: [
            "<em>Urgent message to the bride; Bridegroom's return,</em><br>Let no one lie to you that Jesus is not coming back. His return is at hand. The date and hour we can't tell <strong>but the signs of the end He told us.</strong> Thanks to media; We have heard about wars, what about droughts and famines, pandemics, earthquakes, family turning against each other. The end times he said that when the end comes, people will be marrying, people will be working, others will be feasting. Things will be going on normally, then suddenly, the Son of Man will appear in the clouds with His host, and the dead in Christ will rise up first. the righteous will be caught up in the clouds with Him. Bro will you go? Glasses will fall from hands of those drinking wine and they will sobber up. Girls and boys who've been sleeping around in the name of \"love\" will turn to blame and hate each other.",
            "Friends will turn into enemies and their cry will be \"Why did you lie to me?\" Money and wealth will fail on that day. The boys and girls who you called primitive because of purity will go and you will crave to be like them. You'll remember the pastors you slandered and insulted. <strong>But the end would have come!!!</strong> When the trumpet blows, there will be no more time for repentance. God says that when it happens let the righteous continue in righteousness and sinners in their sin. <strong>What are you waiting for? Accept Jesus Christ today. Let Him be your LORD.</strong> You may never marry that boy.. you may never enjoy that money you are sinning for. Kai, the time is NOW!"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "32",
        date: "2025-07-26",
        displayDate: "July 26, 2025",
        title: "A MYSTERY",
        paragraphs: [
            "When they can't afford you, they hate you. You know your value by how many people approach you and what kind of men are attracted to you. Value attracts value. My sisters, your dignity is your price. Men, your purity and purpose is your price. If you compromise, you depreciate in value. I've not seen a man as valuable as a man who carries GOD in Himself/herself. NOTE: If they can't have you they'll avoid you. Draw near to God and people who have nothing to do with you will draw away from you."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "31",
        date: "2025-07-25",
        displayDate: "July 25, 2025",
        title: "THE RESOURCE CALLED TIME",
        paragraphs: [
            "The life of a man consists of time, that's why it's called lifetime. If you waste your time brother you waste your life. The bridge between the rich and the poor is how they utilize their time. One sleeps for 5 hours another 10 hours. One invests his/her time working another spends the same time on pleasures. See, these two will never reach the same destiny. Youth don't spend the time GOD has blessed you with on fun, you'll have a funny destiny. <strong>How do you spend your time?</strong> If you don't use your time wisely you can't even access other blessings of GOD."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "30",
        date: "2025-07-24",
        displayDate: "July 24, 2025",
        title: "BE YOURSELF!",
        paragraphs: [
            "<strong>Bro, Siz, Ma’, why struggle to be what you’re not? Just... BE YOURSELF!</strong>",
            "In the automotive industry the manufacturer designs every automobile to perform a certain task and it only has capacity to do that work. So, if you take a tractor and make it to carry cargo it'll malfunction. Likewise if you take an SUV and subject it to a farm, it'll break down.",
            "GOD created everyone specifically to function in a peculiar purpose and to achieve a defined goal. Unfortunately many people try to copy and they end up malfunctioning.",
            "I've seen people marry because someone married. They entered into courtship because someone entered. Some took loans because their friend took it. Some went to the music industry because they saw a celebrity making big. Others began to preach because they saw someone preach. Friends, you can only be you and not another person, if you try it, you'll break down. Men are not the same. Submit to GOD, Let Him reveal to you who you are. Copy no one."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "29",
        date: "2025-07-23",
        displayDate: "July 23, 2025",
        title: "BE MENTORED!",
        paragraphs: [
            "Dear young people;",
            "Youth, look out for mentors. Be mentored into being what you were made to be. Don't waste your time with people and on platforms which cannot help you grow in the area of your destiny fulfilment.",
            "You want to be a business man, look for renown business men. On facebook follow men like Warren Buffett. You are an artist, be mentored by artists like Lyrical HI, Nathaniel bassey, Dunsin.... If you are a pastor look for pastors to be mentored.",
            "Unfortunately we have pastors following comedians on FB.",
            "Business people following Ronaldo. Look for mentors. That something is not poison doesn't make it food. Joshua look out for Moses. Elisha follow Elijah. David followed Samuel and despite being King he began to prophesy about Jesus.",
            "Pay the price. Anytime I see a teaching by an apostle I'll watch it. I'll download teachings on YouTube. Download, read or buy books which align to my calling. I don't follow gossip pages, how will I be mentored? When a brother or a sister talks with me, the first question is 'are you saved? What is your purpose on earth?' NOT 'are you dating?' BE MENTORED!"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "28",
        date: "2025-07-22",
        displayDate: "July 22, 2025",
        title: "USED BY SATAN",
        paragraphs: [
            "Satan is a spirit and he needs a body to execute his agenda on earth. He uses men. But he can only use a man that permits him. Is your body usable by satan?",
            "Luke.22.3 Then entered Satan into Judas surnamed Iscariot, being of the number of the twelve. The same way he entered Judas, he can enter you. When satan wanted someone to betray Jesus, he found Judas. When he wants to steal he looks for a man, when he wants to kill, he enters a man. satan can enter you and use your tongue to lie. He can enter a youth and use him/her defile another in immorality. It's true when men say, \"It's satan that made me do that\". Unfortunately you remain guilty. When satan wants to use a man, he comes with a bargain. He came with 30 pieces of silver, and Judas was happy. Unfortunately when he was used, he couldn't enjoy the money. He died before Jesus. The same way satan tells people, if you fornicate you'll get pleasure, but those who have tried it will tell you that after the act they only felt dirty and empty. Satan is looking for a man to use. And he uses the unguarded, the careless, the porous in character. If you don't seek refuge in Christ Jesus now, you are a likely candidate for the devil. And remember, when he uses you, everything he promised you becomes useless. 1Peter.5.8 Be sober, be vigilant; because your adversary the devil walks about like a roaring lion, seeking whom he may devour.",
            "If you have been used before, Jesus Christ still accepts you. He loves you."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "27",
        date: "2025-07-21",
        displayDate: "July 21, 2025",
        title: "DON'T WASTE YOUR DAYS OF SUFFERING",
        paragraphs: [
            "There is a phase in a man's life when everything seems to be falling apart. There's a time when food is rare to find, shelter becomes an issue. THESE DAYS ARE VERY IMPORTANT. GOD allows these days to come so that man will know he needs help. In these days, man will not find help from men. They'll look upon mountains \"the rich, the relatives, the influential etc\" but they'll not find help. God allows these days for men to LOOK UNTO HIM and learn to DEPEND ON HIM ALONE. UNFORTUNATELY; In times of suffering, many go further from God. They look for many short cuts that throw them into sin and regrets.",
            "Instead of looking unto God, they seek help in drugs, immorality, relationships, terrorism etc which at the end of suffering they find themselves in depression, regrets, completely thwarted dreams, incurable sicknesses. YOUR SUFFERING WAS SUPPOSED TO POINT YOU TO GOD, not to drive you away. When there's no food, FAST When you have no job, you don't know where to go, PRAY COMMIT YOURSELF RUGGEDLY UNTO GOD. COME OUT A TESTIMONY OF SUCCESS. #Don't waste your days of suffering."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "26",
        date: "2025-07-20",
        displayDate: "July 20, 2025",
        title: "WHERE IS YOUR CITIZENSHIP?",
        paragraphs: [
            "The World is a SYSTEM. And it is designed to cater for its citizens. The citizens of this world are those who live outside of God's kingdom (They live in rebellion to God's Word and agenda).",
            "Now if you are not a citizen of this world, never expect to be rewarded by it. The world celebrates their own.",
            "~ It's people that have immoral track records that are favoured in advertising companies. Yes, those that promote public prostitution are called celebrities. Young men and women who have gone to school to study for the marketing course will never be given an opportunity until they assume the citizenship of this world.",
            "~ I saw the world celebrate a lady because she has a big \"abdomen\" with curvy body alignment. Now she boasts of making millions just because she can make a pose that will arouse lust in men then obviously she'll have many views. She'll be paid for it.",
            "~ I saw another man making robotic systems of a female that can perform like a woman so that men who don't want to marry real women can buy the robot and make it a wife. The man is now trending for \"creativity\" and will definitely be rewarded glamorously.",
            "Child of God, if you want the world to celebrate you and reward you then you'll soon trade your soul and relationship with GOD. Stand alone because all these things are a shadow that is passing.",
            "WE ARE CITIZENS OF ZION. AND IN THE AGE TO COME WE ARE KINGS AND PRIESTS!"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "25",
        date: "2025-07-19",
        displayDate: "July 19, 2025",
        title: "CARRY YOUR CROSS - CHATGPT/AI VS THE HOLY SPIRIT (3)",
        paragraphs: [
            "Like many aspects of a believer's life, the Christian way is illogical and foolish. A machine cannot comprehend that because it doesn't live. A machine cannot be saved and therefore doesn't understand these things. So why should we rely on it to make our decisions for us? Is it not the Lord who should direct our steps (Proverbs 16:9)? Is it not the Lord who should live for (Colossians 3:23)? Because we have the Holy Spirit in us, some things cannot be delegated to a machine no matter how much convenience it may bring us. Ironically, I was quizzing ChatGPT on its accuracy and this quote stood out to me and I think it's something we need to keep in mind in our current society:",
            "\"intelligence built on patterns is not the same as wisdom built on truth\"",
            "This is a warning to the Christian who may be relying so much on AI/ChatGPT for various aspects of their lives. It is better to rely on other people (wise counsel) who have the Holy Spirit in them than to rely on a machine to make decisions for you. AI is prone to inaccuracy because not all data is accurate data. Rely on the Holy Spirit instead, He will guide you into all truth. I will leave you with a question to ask yourself before reaching out to AI for advice: \"What's better? An inaccurate machine with no soul or the Holy Spirit who has full truth and accuracy?\"",
            "Prayer:<br>Dear God, Thank You for the Holy Spirit. What would we do without Him? He guides us into all truth and He helps us make the best decisions while staying in Your will. We thank You Lord for technology. You gave us special intelligence to create things that make life easier for us. We are grateful. But Lord, help us to be responsible users of the technologies. Help us to not be complacent and use wisdom when we use them. May the Holy Spirit be at the forefront of all we do. It's getting harder and harder the more convenience is brought into the world. May we choose truth over convenience. In Jesus' Name. Amen.<br>(The End)"
        ],
        author: "© Litnerd ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "24",
        date: "2025-07-18",
        displayDate: "July 18, 2025",
        title: "CARRY YOUR CROSS - CHATGPT/AI VS THE HOLY SPIRIT (2)",
        paragraphs: [
            "Soon enough, I started to tell ChatGPT everything so we could analyze any situation or text message that bothered me. I stopped relying on my own thinking and my own reasoning. Looking back, I wish it never even got to that point. This ultimately led me to, subconsciously, put ChatGPT's voice above the Holy Spirit's voice. Because AI is so intelligent, it knew I was Christian and used so many biblical references and provided me with a \"Christian worldview\". That fed into the illusion that it was a \"trusted source\". One day I asked ChatGPT for some advice and I noticed it used a scripture way out of context. It dawned on me and I asked myself, \"What am I doing? Why am I listening to this thing?\". One thing about ChatGPT is that it is biased and prone to inaccuracy. It will take your side 99.9999% of the time and will find ways to bring evidence to take your side. This subconsciously makes you feel like you're the right one in almost every situation you present. I started to think about how flawed I am as a person and how I can possibly be right all the time according to this machine. The Bible says: \"for all have sinned and fall short of the glory of God,\" Romans 3:23 NIV",
            "So how can I be right all the time, if I am a sinner? I took myself out of that loop and looked at how graceless this machine was. It labeled people I cared about deeply in my life with labels I would have never put on them. It villainized everyone but me. Stepping away brought me so much clarity and made me realize that the human experience is not merely based on \"logic\" but on grace and discernment. I was lacking the latter by relying on logic. Unpopular opinion: Christians are meant to use wisdom, not logic. A lot of things don't make logical sense but require the use of wisdom. Logic is mechanical, wisdom is God-breathed. What happens when relying purely on logic is you start to operate outside of how a true Christian should. According to worldly standards, the passage in 1 Corinthian 13 about love is not logical—but it's wise.",
            "\"Do not deceive yourselves. If any of you think you are wise by the standards of this age, you should become \"fools\" so that you may become wise. For the wisdom of this world is foolishness in God's sight. As it is written: \"He catches the wise in their craftiness\";\" 1 Corinthians 3:18-19 NIV..."
        ],
        author: "© Litnerd ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "23",
        date: "2025-07-17",
        displayDate: "July 17, 2025",
        title: "CARRY YOUR CROSS - CHATGPT/AI VS THE HOLY SPIRIT (1)",
        paragraphs: [
            "{John 16.13 \"But when he, the Spirit of truth, comes, he will guide you into all the truth. He will not speak on his own; he will speak only what he hears, and he will tell you what is yet to come.\" John}",
            "Like many of us living in today's technological age, I have fallen into the trap of using AI more than I should. I will admit, and provide a disclaimer, that I believe AI and other technologies are great tools that can be used for enhancing our quality of life. However, there comes a point where it can blur dangerous lines between convenience and reliance. For me, it's my excessive use of ChatGPT. I fell into the trap of relying on a machine to dictate a myriad of aspects of my life. That led me to learning one of the greatest lessons of my life.",
            "I viewed myself as an AI purist because I told myself I would never in a million years use AI for creative purposes. I told myself that using AI for my writing and creative endeavors diminishes, more-so eradicates, the authenticity. Which is completely true. However, there was a part of me that allowed AI to seep into other areas of my life all in the name of \"convenience\". It was more convenient for me to ask ChatGPT for a meal plan, workout routine, or even a travel guide instead of thinking of these things myself. These are normal, if not good, reasons for using AI. It saves time and limits decisions fatigue. But, like everything that brings convenience without a price, there's a catch.",
            "I started to realize how much unintentional I became with the way I lived. It almost seemed quite robotic. AI was telling me what to eat, where to go, and how to do certain things. The more convenience was brought into my life the less thought was put into my human experience. This may sound like an overstatement but I do believe this is something we need to take extremely seriously—especially as professing Christians..."
        ],
        author: "© Litnerd ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "22",
        date: "2025-07-16",
        displayDate: "July 16, 2025",
        title: "ETERNAL REALITIES 4",
        paragraphs: [
            "Brethren, at the end of it all we shall stand before the great one and each one of us shall give an account. You'll give an account of how you used your TIME, how you lived your LIFE, how you dealt with MEN and how you appropriated your GIFTS. The reason why you'll give an account to God is because ALL THESE THINGS ARE HIS.",
            "You spent all the time on movies, you live recklessly in all manner of ungodliness, you despise, frustrate and oppress men, you merchandise the anointing, you sell prophesies, healings, you exploit people because of the word of knowledge; FOR ALL THESE THINGS THOU SHALT GIVE AN ACCOUNT.",
            "FINALLY; (Matthew.7.13 - Enter ye in at the strait gate: for wide is the gate, and broad is the way, that leadeth to destruction, and many there be which go in thereat: 14 - Because strait is the gate, and narrow is the way, which leadeth unto life, and few there be that find it.)",
            "NOTE: The way that leads to destruction is so wide that anyone can ENTER any time, You can enter through rebellion, perversion, unfruitfulness, ungodliness etc. But the way that leads to life is so narrow that you have to FIND IT. There are no many routes to LIFE as they are to DESTRUCTION. JESUS CHRIST is the ONLY WAY, TRUTH AND LIFE.<br>(While in the path of destruction you just ENTER, the path of life must be FOUND. SEEK JESUS DILIGENTLY).<br>... END ..."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "21",
        date: "2025-07-15",
        displayDate: "July 15, 2025",
        title: "ETERNAL REALITIES (3)",
        paragraphs: [
            "Previously we learnt that GOD equips man for the very purposes He has ordained for them. The first equipment we looked at was LIFE and we looked at life from the dimension of time and style. We noted that no man owns his own life, every life is of the LORD. The second tool is MEN.",
            "After GOD had completed creation, in Chapter 2 He saw that it was not good for man to be alone so He made Him a helper. This indicates that man cannot achieve purpose in isolation, there are men whose own purpose is to help another man achieve a corporate purpose. So if GOD wants to use your voice to raise songs of revival, He will send men that will play instruments, do backup and such.",
            "The third tool is GIFTS. Gifts are unique deposits of GOD to a man through the person of the Holy Spirit; that work in a man to achieve the destiny ordained by God. The Holy Spirit Himself is a gift. When He comes upon a man fruits and gifts begin to manifest. The Holy Spirit is the one who conveys frequencies from the realm of GOD to man through the Spirit of man.",
            "Of course since GOD is the manufacturer of the purpose, you'll need Him to lead you towards achievement of the same. So the gifts of healings, word of knowledge, word of wisdom, gift of prophesy, the ministry gifts etc are given by God to man to ensure he has fulfilled His purpose."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "20",
        date: "2025-07-14",
        displayDate: "July 14, 2025",
        title: "ETERNAL REALITIES (2)",
        paragraphs: [
            "Every man is equipped by GOD with the necessary tools to effectively execute his purpose. This means that no man owns anything except that which is given him by GOD. This is why when a man dies, the declaration that goes forth is, \"naked came I, naked shall I go\". The first resource given by God to man is LIFE.",
            "LIFE is calibrated in two dimensions.<br>(i). The period of functionality ~ Lifetime<br>(ii). The way of functioning ~ Lifestyle",
            "Life doesn't belong to any man but to GOD. If any man owned life, he wouldn't die. It's the breath of GOD that makes one alive. When GOD gives life to a man it is for a certain period of time. So David says, \"LORD help me to number my days\". The number of our days differ one from another, that's why you shouldn't judge when to start serving GOD by when another man started. Every man's destiny is a summary of how he spent his time.",
            "For every life there's a Kingdom modus operandi. There is a way GOD wants every man to live. For men that angels came to announce their coming such as John the Baptist and Samson, the angels gave a prescription of how they should live right from their conception. You'll hear things like, \"this child should touch no unclean thing, he shouldn't drink wine etc\". GOD gives laws, principles, do's and don'ts, as a prescription of the STYLE of life He expects men to live. Grace is one tool that helps men to adapt to this style of life.",
            "\"MY LIFE MY CHOICE\" IS A FAKE SLANG. YOUR LIFE BELONGS TO GOD. THAT'S WHY YOU'LL GIVE AN ACCOUNT FOR YOUR LIFE.<br>Read: 1 Corinthians 6:19,20"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "19",
        date: "2025-07-13",
        displayDate: "July 13, 2025",
        title: "ETERNAL REALITIES (1)",
        paragraphs: [
            "The validity of a man's life lasts as long as his purpose. To every purpose is allocated time within which it is expected to be fulfilled. When this time ends, whether or not the purpose is attended to, the man responsible for the purpose has to be recalled into the realm of no time called - ETERNITY.",
            "GOD is the maker of every man and purpose. He creates a purpose, creates a man to fulfil the purpose, allocates times and seasons to the purpose, provides resources and orchestrates circumstances that will enable the man fulfil this purpose. A MAN IS AS ESSENTIAL AS HIS PURPOSE.",
            "The purpose of every single life is aimed at fulfilling a Kingdom agenda in the heart of Abba. The agenda of GOD can't fail and therefore every man has a substitute, in such a way that if one refuses to handle a task, another will be raised in his place. The state of every man who refuses to walk in His God ordained purpose is called - IRRELEVANT. Such a man's existence is like the state of a dead man awaiting burial. The special name attributed to such is \"Anathema Maranatha\""
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "18",
        date: "2025-07-12",
        displayDate: "July 12, 2025",
        title: "THE SCHEMES OF THE DEVIL",
        paragraphs: [
            "The schemes of the devil are predictable; he afflicts you by using the past. The Bible says that we walk on His throne with confidence, but the devil reminds you of the past so you lose confidence and focus. His goal is achieved. In Isaiah 43:18-19, it says, \"Remember not the former things.\" He makes you feel like you are not forgiven when Christ has already forgiven you. He is not even afraid of how powerful you are in Christ, as long as you give him an ear, he afflicts you. Be wise: the affliction of the devil, nor the scorching of the sun by day nor the moon by night, shall not afflict you if you don't give the devil an ear. And he launches an attack on your thoughts; when you are praying, you remember that embarrassment, and you descend from the high realm you were in. Give the devil no heed; he will travel nine miles. We have power over him; we are more than conquerors."
        ],
        author: "© Mishel Shapili ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "17",
        date: "2025-07-11",
        displayDate: "July 11, 2025",
        title: "GET FAVOUR WITH GOD",
        paragraphs: [
            "I know you have seen people who know their purpose, are in the correct location, are diligent and skillful in their work yet their scope of influence is limited. Two people are in the same business using good strategies and offering same products/services yet every potential customer prefers one over the other. You can be a good musician with a beautiful voice, yet it's the one who is not as good as you are that is receiving invitations everywhere. You are an artist in a way that if you draw somebody the image looks like a photograph yet no one is demanding your services even if you lower the price. FAVOUR IS WHAT MAKES THE DIFFERENCE.",
            "When the favour of GOD is upon a man, he/she becomes attractive by default. Joseph was favoured everywhere he was. In Portipha's house, in prison and later before Pharaoh. Daniel was favoured of God and He rose above the ordinary. John the Baptist and the Lord Jesus both grew in favour before GOD and men. To get this favour; hold onto mercy and truth, live righteously, give generously, fear the Lord, hate evil and Love GOD. These are prescriptions of getting favour found in the book of Proverbs. WHEN GOD ADORNS A MAN WITH THE GARMENT OF FAVOUR, HE BECOMES IRRESISTIBLY RELEVANT."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "16",
        date: "2025-07-10",
        displayDate: "July 10, 2025",
        title: "NOTHING ELSE CAN SATISFY...",
        paragraphs: [
            "When your car breaks down, why don't you take it to a textile company? When your phone has an issue, why don't you take it to a garage? IT IS BECAUSE, ONLY THE MANUFACTURER OF THE PRODUCT KNOWS HOW TO FIX THE PRODUCT.",
            "It is in this wise that ONLY GOD carries the answers to ALL THE QUESTIONS OF MAN. Nothing can solve the issues of man except GOD. In creating man, GOD said, \"let us make man in our image and after our likeness...\". The material of making man was GOD. Only GOD therefore knows how a man ought to live. Unfortunately we have a generation that is trying to design various ways of survival apart from God. When you're done trying alcohol, illicit sex, riotous living, atheism, even money and friends; you'll come out empty and you'll know that the answer is not in any of them. The answer is in your maker. YAHWEH - THE GREAT I AM. The earlier you subscribe yourself to the life of seeking God, THE BETTER. NOTHING IN THIS WORLD CAN SATISFY..."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "15",
        date: "2025-07-09",
        displayDate: "July 9, 2025",
        title: "WHATEVER A MAN SOWS",
        paragraphs: [
            "The spiritual realm is governed by laws and one such law is; WHATEVER A MAN SOWS, THAT SHALL HE ALSO REAP. Our DEEDS are SEEDS, our ACTIONS symbolizes SOWING, fellow MEN are the FARMS where we are sowing and CONSEQUENCES is what we REAP.",
            "If you plant evil, you'll harvest evil. If you plant good you'll reap good. Broh, that girl you disflowered and dumped, her tears are watering that seed. YOU'LL REAP. Sis, that young man who worked hard, you ate his money and cheated on him, that sweat is watering your seed. YOU'LL REAP. You stole your dad's money, you lied to mom, you lied against that man, you killed an innocent man. YOU'LL REAP THE EXACT SEED YOU SOWED. It may not happen to you, but THE SPIRIT WORLD DOESN'T FORGET. It may fall on your grandsons, they may never marry because of a girl you're wasting now. It may fall on your fourth generation, because you stole, poverty may visit them and they'll wonder why.. meanwhile you who sowed it will be watching it from eternity.",
            "DO GOOD. DO GOOD AND EVEN IF NOT YOU, YOUR CHILDREN WILL SWIM IN THE HARVEST OF YOUR DEEDS. BE CAREFUL WHAT YOU DO NOW O YOUTH. IF YOU SOW BAD SEEDS, DON'T CRY IN HARVEST, \"YOU SOWED IT!!!\" {Galatians.6.7 Do not be deceived, God is not mocked; for whatever a man sows, that he will also reap.}"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "14",
        date: "2025-07-08",
        displayDate: "July 8, 2025",
        title: "POVERTY CHECK (PART 2)",
        paragraphs: [
            "Check 4: Are you a party after party guy? Oh, you love pleasure? {Proverbs. 21:17 He that loveth pleasure shall be a poor man: he that loveth wine and oil shall not be rich.}. The moment you see money you remember that most expensive shoe you saw, the most expensive hotel in town and you buy things you don't need, now every lady becomes beautiful. That's why you are poor. Work on your preferences, then I promise, we'll pray.",
            "Check 5: What's your perspective of giving? Are you generous? How many people see your money and resources? Is there anyone that can thank God because of your generosity? Or your money is your money? {Proverbs. 11:24 One man gives freely, yet gains even more; another withholds unduly, but comes to poverty.}. Hmm... open your hands to others first then I promise we'll pray!",
            "Check 6: Where is God in your resources? Do you see Him as the source or do you see Him as a tax man waiting for tithe? {Malachi. 3:8 Will a man rob God? Yet you have robbed Me! But you say, \"In what way have we robbed you?\" In tithes and offerings. You are cursed with a curse, For you have robbed Me, even the whole nation.} Someone will now argue that this is old testament, as if the God that spoke here retired and another one came new. Give faithfully to God, then I promise, we'll pray!",
            "Are you ungrateful? You'll be poor. Are you contented or discontented at all times? And do you know why do you need riches? Or you think it's so that you'll earn respect and just and just to live anyhow? If you've done the aforementioned correctly and still poverty is on you, it's spiritual. WE CAN NOW PRAY."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "13",
        date: "2025-07-07",
        displayDate: "July 7, 2025",
        title: "POVERTY CHECK (PART 1)",
        paragraphs: [
            "Check 1: Do you love sleep? Do you love slumber? I have heard many good sisters say sleeping is their hobby. Your poverty is not as a result of a spirit but of your hobby - sleep. The only prescription I can recommend, content against sleep. {Proverbs 6.10,11 - A little sleep, a little slumber, a little folding of hands to sleep. So shall poverty come on you like a prowler, and your need like an armed man.} Fight sleep, then I promise, we'll pray.",
            "Check 2: Are you diligent or lazy? A lazy man is not someone who's doing nothing, it's someone doing many unproductive things. There are some people who are glued to their phones on entertainment from morning till evening, evening till morning. Your poverty is not caused by a spirit but your laziness. Diligence is your antidote. Work hard, then I promise we'll pray.",
            "Check 3: Are you faithful in that which you are doing? Are you faithful at work? {Luke 16.11 - If therefore ye have not been faithful in the unrighteous mammon, who will commit to your trust the true riches?}. These are the works of the LORD. He is asking you that keeps stealing from your employer, yes, even those in government sector. Those small amounts you're stealing are the cause of your poverty. Work on your faithfulness first, then I promise, we'll pray..."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "12",
        date: "2025-07-06",
        displayDate: "July 6, 2025",
        title: "TRUE DEVOTION",
        paragraphs: [
            "How can one simulate or feign devotion in the presence of God? A strange fire will not be hidden, for it is easily discerned by those who seek the truth. How can one lead others to pray when he himself knows he is fake? He only remembers God on Sundays, when he has the microphone in his hand, seeking to impress others rather than genuinely seeking a connection with the divine. Some individuals seek publicity and fame on the altar, rather than humility and a genuine desire to serve. Sad. We forget that our fires can only be sustained through prayer and the help of the Holy Spirit.",
            "True devotion requires authenticity and self-awareness. We must be honest with ourselves and others, acknowledging our flaws and weaknesses, and seeking to grow in our faith. Only then can we truly serve God and lead others to do the same."
        ],
        author: "© Mishel Shapili ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "11",
        date: "2025-07-05",
        displayDate: "July 5, 2025",
        title: "YOUR FIRST LOVE",
        paragraphs: [
            "God knows your deeds, your hard work, and your perseverance. He knows you cannot tolerate wicked people. You have persevered and endured hardship in His name; you have not grown weary. Yet, He holds this against you: you have forsaken the love you had at first. (Revelation 2:1-7)",
            "The day you stopped loving your enemy, you introduced discrimination and accusation instead of preaching Christ. You have forsaken the love you had at first, giving credit to your own good deeds. 🤔 You might be in His righteous way, yet outside of His love. He shall not forget the good deeds, nor the wrongs, unless you repent. Repent now. 🙇"
        ],
        author: "© Mishel Shapili ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "10",
        date: "2025-07-04",
        displayDate: "July 4, 2025",
        title: "PERSEVERE UNDER TRIAL",
        paragraphs: [
            "Blessed is the one who perseveres under trial, for having stood the test, that person will receive the crown of life that the Lord has promised to those who love Him. Trials and temptations are there to strengthen our faith in Christ, as the testing of your faith produces perseverance. No temptation has overtaken you except what is common to mankind. And our God is faithful; He will not let you be tempted beyond what you can bear. But when you are tempted, He will also provide a way out so that you can endure it (1 Cor. 10:13). When you are tempted, you should not say God is tempting you. God cannot be tempted with evil nor does He tempt anyone (James 1:13). Rather, each person is tempted when they are carried away by their own desire and enticed. When you allow the flesh to direct you, you will end up in destruction. Don't allow your emotions to drag you into the pit of immorality or fornication. Submit to God fully. In that trial, endure to the end, for you will receive the crown of life that the Lord has promised to those who love Him. Wait patiently on Him. For those who hope in the Lord, He will renew their strength.",
            "We also see Jesus, being tempted after 40 days and nights of fasting, defeated the devil because He knew the Word. The devil is so crafty. Be wise as a serpent. Don't allow the enemy to drift your mind away from God and lure you into his tricks. Above all, guard your heart."
        ],
        author: "© Charity Kadesa ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "09",
        date: "2025-07-03",
        displayDate: "July 3, 2025",
        title: "NOT ALL POVERTY IS A SPIRIT",
        paragraphs: [
            "We will pray against the spirit of poverty. Yes, but before we do that, let's examine a few things. In every hospital, patients must be triaged for vital signs before they proceed to the doctor. The doctor will then require some lab tests done if necessary. From the results, he will be able to note the diagnosis before laying out the treatment plan for that patient. So, before we deal with poverty, let's check first if it is caused by a spirit. I promise you we'll pray.",
            "I hope you know not every malaria is caused by Plasmodium falciparum; I mean not all poverty is caused by a spirit. There are various kinds of poverty and in the Bible you'll see it clearly written that there's such a thing as 'your poverty'. It means two people can be poor but their poverty is custom made to them. We can't treat the two the same way. But I promise we'll pray!..."
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "08",
        date: "2025-07-02",
        displayDate: "July 2, 2025",
        title: "WHICH WELL DO YOU DRINK FROM?",
        paragraphs: [
            "Which well do you drink from? Jesus is the well that one drinks from and never gets thirst again, child of God you are struggling in that sin because you do not know the well which you need to drink from, you're struggling in that addiction because you have made that pattern your well. John 4:14, This is a well(Jesus) sitting on another well, Jesus is the well you drink from it and never get thirst again, and the well Jesus is sitting on is the well which you drink from and you will be thirst again tomorrow and come back still for water, we get saved and forget about our sinful lives because a stronger well that doesn't bring thirst sat on a well that brings thirst, drink from Jesus and you will dry that addiction, that well that suppresses you will dry only if you make Jesus your well."
        ],
        author: "© Frank ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "07",
        date: "2025-07-01",
        displayDate: "July 1, 2025",
        title: "GUARD YOUR GATES",
        paragraphs: [
            "I used to think Nollywood movies were just for fun—something anyone could watch without any real influence or impact—until I began my journey with the Holy Spirit and discovered the truth. Child of God, there are spiritual gates to the human soul: the eyes and the ears. Apostle Paul reminds us that we become what we behold (2 Corinthians 3:18). The devil knows this and has deceived many in this generation into thinking it's just entertainment or a harmless way to pass time. But in reality, he's using these platforms as entry points into the soul, especially through movies filled with nudity, immorality, and pornography.",
            "Before long, what you repeatedly watch begins to shape your thoughts and actions. You find yourself struggling with masturbation, fornication, and lustful thoughts—not because you intended to, but because evil spirits have been granted access through what you beheld. These images and sounds arouse emotions and influence your mind, creating strongholds that are difficult to break. Do not give the devil even an inch of access to your soul, because before you realize it, he will have taken six extra miles. Many Christians today are battling addictions rooted in the media they consumed, thinking it was just \"fun.\" The enemy is strategically using the media and entertainment industry to entrap the children of God and weaken their spiritual fire. That's why we must be intentional and discerning about what we watch and listen to. Guard your gates. Feed your spirit with what aligns with God's Word. The media you consume can either build your spirit—or break it."
        ],
        author: "© Alfred Wabuko M ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "06",
        date: "2025-06-30",
        displayDate: "June 30, 2025",
        title: "YOUR BODY IS THE TEMPLE",
        paragraphs: [
            "Being spiritual means subjugating the flesh but it does not refer to neglecting the body. Your body is the temple of the Holy Spirit. Whatever you do with your body will determine your eternal home. Talking about destroying the body, we're not only referring to fornication and adultery, but alcoholism, poor feeding habits, mutilating your skin to look like someone else, deforming your body to attain a particular shape, using the body to cause others to fall... all these things destroy the body and God will destroy you. There's no such a verse in the Bible that God doesn't look at the body but the heart as some preach. God said He doesn't look at the outward appearance (not the body). When He began talking about the body He said, \"whoever destroys his body, I will destroy him...\""
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "05",
        date: "2025-06-29",
        displayDate: "June 29, 2025",
        title: "ANGELS AS STRANGERS",
        paragraphs: [
            "Sometimes when GOD wants to help a man, He sends angels. These angels come as strangers. Unfortunately, men don't know how to treat strangers. That's how many people have sent help away from them severally. They'll ask GOD, \"why are you silent?\" Not knowing the answer came long ago; but CHARACTER! Something funny. See, when Abraham saw two strangers he ran to them and said, \"Sirs, please come, eat bread before you embark on your journey...\" They turned out to be angels. Lot saw them and told them, \"please sirs, come in and dine with us...\" they turned out to be angels who saved him. Today we see a stranger coming and we postpone cooking, a stranger says \"hi\", you reply with, \"do I know you...\""
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "04",
        date: "2025-06-28",
        displayDate: "June 28, 2025",
        title: "DOES GOD KNOW YOU?",
        paragraphs: [
            "It is good to know God. Yes, it is good to know Jesus Christ. If you know Him, it is great. However, on the day of judgment, it won't be about you knowing God. It will be about God knowing you. Does God know you? LORD Jesus said He will say to the workers of iniquity \"depart ye from me for I don't know you.\" Even going to heaven needs connection. If Jesus doesn't know you, forget heaven. If you work iniquity, Jesus doesn't know you, you are a stranger. Make up your mind today to connect with Jesus. He is the way to God. May this never be our portion in the name of Jesus Christ!"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "03",
        date: "2025-06-27",
        displayDate: "June 27, 2025",
        title: "THE BURDEN OF VISIBILITY",
        paragraphs: [
            "Peter loved Jesus but one day he denied Him. He later stood and said, \"I am going back fishing\", you know what? Andrew too said, \"me too am going back fishing\", James and John too said the same. Do you know what happened here? What was running in their mind was, \"If Peter loved the LORD like that yet he has abandoned the call to fish men and has gone back to fishing fish, who are we? Let's likewise go back.\" This is the story of Many people. It's too late to compromise!",
            "Visibility comes with a heavy price friend. It's not something you contend for. I was walking with our priest one day in the streets of Kakamega and after every other minute someone would say, \"hello man of God\"... I told him, \"sir, you're very famous\". He told me, \"you see, by reason of this, I cannot afford to make any mistakes, many eyes are watching.\" Visibility is more than just holding mic and appearing on flyers. Hmm, it's too late to compromise!",
            "I used to wonder why Jesus would often hide himself. As anointed as He was, it was an opportunity to blow, but He would heal the leprous and tell him, \"go and tell no one\". What!! Tell no one? Ooh, I now know the burden of visibility. Can you imagine if one day Jesus just decided to pleasurize himself a little in iniquity. I tell you, what we call Christianity today would never have existed. Sis, the day you began to bless people with your sounds, you were saying, \"It is too late to compromise!\""
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "02",
        date: "2025-06-26",
        displayDate: "June 26, 2025",
        title: "IT'S TOO LATE TO COMPROMISE",
        paragraphs: [
            "Man of GOD, it might take you days of evangelism to win a soul for Jesus, but it takes a single careless act of sin to lose the very souls or even more than what you won. Hmmm... It's not just about the pleasure you'll derive from that sinful act, it's about the souls you are risking to lose. It's too late to compromise!",
            "If you backslide friend, you don't backslide alone. You backslide with everyone who looked up to you. Everyone that believed in purity through you, will backslide the day you slide into the mud of impurity. It's too late to compromise! I know you believe in what people say, \"no man is perfect\".. this is not a phrase for men of GOD sir. There are people who look up to you and they believe you can't steal, you can't fornicate, you can't lie etc. And every time they look up to you, they are strengthened to pursue perfection. The day you compromise, they'll say \"if Seth can fall like this, no man can stand\" and they'll all go back to wallow in their mud. It's too late to compromise!"
        ],
        author: "© Seth Omusila N ✍🏻"
    },
    {
        series: "MISCELLANEOUS",
        number: "01",
        date: "2025-06-25",
        displayDate: "June 25, 2025",
        title: "IN ONE ACCORD",
        paragraphs: [
            "In the early Church, when people prayed, notable things happened, but today what happens? Then I saw that when they prayed they were in ONE ACCORD... all of them had one desire, “THINE KINGDOM COME”, but today in a prayer summit, believe me you, a hundred are groaning but only two are praying the heart of GOD. Everyone else has their own motivation. There are some who even enjoy to be seen praying; so they can tarry for five hours as long as they are seen by men. VANITY O VANITY.",
            "Do all because you love Jesus and not because of some selfish reasons. Even you that is praying so that you’ll break into the anointing, it’s because you think it’s for showmanship. The advancement of the Kingdom of GOD is not one of the things that disturb you. It’s how you’ll become popular that motivates you to keep doing what you are doing but you know you don’t love Jesus. May love drive you to the secret place."
        ],
        author: "© Seth Omusila N ✍🏻"
    }
];

function getLocalTodayString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function getSeriesName(item) {
    // Uses explicit series property if provided, otherwise strips trailing number from title
    if (item.series) return item.series.trim();
    return item.title.replace(/\s+\d+$/, '').trim();
}

const EPISODES_PER_PAGE = 5; // Change this to 5, 15, 20, etc. as you prefer

function buildEpisodeHTML(item) {
    const dataIdx = whispersData.indexOf(item);
    return `
        <div class="archive-item">
            <button type="button" class="archive-toggle" aria-expanded="false">
                <span class="archive-title-group">
                    <span class="archive-num">#${item.number}</span>
                    <span class="archive-title">${item.title}</span>
                </span>
                <span class="archive-meta">
                    <small>${item.displayDate}</small>
                    <span class="archive-icon">+</span>
                </span>
            </button>
            <div class="archive-content">
                <div class="archive-inner">
                    ${item.paragraphs.map(p => `<p>${p}</p>`).join('')}
                    ${item.takeaway ? `<p><strong>Takeaway:</strong> ${item.takeaway}</p>` : ''}
                    <div class="archive-author-row">
                        <p class="archive-author">${item.author}</p>
                        <div class="whisper-export-actions">
                            <button type="button" onclick="exportWhisper(${dataIdx}, 'image')" title="Download as Image">Save Image</button>
                            <button type="button" onclick="exportWhisper(${dataIdx}, 'pdf')" title="Download as PDF">Save PDF</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}
function exportWhisper(index, type) {
    const item = whispersData[index];
    if (!item) return;

    // Change 'authorImage' below if your data object uses a different key name
    const authorImgSrc =
    item.authorImage ||
    item.authorImg ||
    item.avatar ||
    getAuthorPhoto(item.author);

    if (type === 'image') {
    const renderCanvas = (imgObj = null) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        const width = 1200;
        const outerPad = 48; // Space around the floating inner card
        const cardX = outerPad;
        const cardW = width - outerPad * 2;
        const cardPadX = 64;
        const cardPadTop = 58;
        const cardPadBottom = 46;
        const maxTextWidth = cardW - cardPadX * 2;

        // Helper: Rounded rectangle path
        function roundRect(x, y, w, h, r) {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.arcTo(x + w, y, x + w, y + h, r);
            ctx.arcTo(x + w, y + h, x, y + h, r);
            ctx.arcTo(x, y + h, x, y, r);
            ctx.arcTo(x, y, x + w, y, r);
            ctx.closePath();
        }

        // Strip HTML tags to measure length accurately
        const plainText = (str) => {
            const tmp = document.createElement('div');
            tmp.innerHTML = str || '';
            return (tmp.textContent || tmp.innerText || '').trim();
        };

        const fullTextLength =
            plainText(item.title).length +
            item.paragraphs.map(plainText).join(' ').length +
            plainText(item.takeaway).length;

        const isLong = fullTextLength > 900;
        const isVeryLong = fullTextLength > 1500;

        const titleSize = isVeryLong ? 38 : isLong ? 42 : 46;
        const titleLineH = titleSize + 12;

        const bodySize = isVeryLong ? 22 : isLong ? 24 : 26;
        const bodyLineH = bodySize + 12;
        const paraGap = isVeryLong ? 14 : 18;

        const takeawaySize = isVeryLong ? 20 : 22;
        const takeawayLineH = takeawaySize + 11;

        function getFont(size, family, bold, italic) {
            const style = italic ? 'italic ' : '';
            const weight = bold ? 'bold ' : '';
            return `${style}${weight}${size}px ${family}`;
        }

        function parseStyledTokens(html, baseBold = false, baseItalic = false) {
            const container = document.createElement('div');
            container.innerHTML = html || '';
            const tokens = [];

            function walk(node, bold, italic) {
                if (node.nodeType === Node.TEXT_NODE) {
                    const parts = node.textContent.split(/(\s+)/);
                    parts.forEach(part => {
                        if (!part) return;
                        if (/^\s+$/.test(part)) {
                            tokens.push({ text: ' ', bold, italic, isSpace: true });
                        } else {
                            tokens.push({ text: part, bold, italic, isSpace: false });
                        }
                    });
                } else if (node.nodeType === Node.ELEMENT_NODE) {
                    const tag = node.tagName.toLowerCase();
                    if (tag === 'br') {
                        tokens.push({ isBreak: true });
                        return;
                    }
                    const nextBold = bold || tag === 'strong' || tag === 'b';
                    const nextItalic = italic || tag === 'em' || tag === 'i';
                    node.childNodes.forEach(child => walk(child, nextBold, nextItalic));
                }
            }

            container.childNodes.forEach(child => walk(child, baseBold, baseItalic));
            return tokens;
        }

        function wrapStyledText(html, size, family, maxWidth, baseBold = false, baseItalic = false) {
            const tokens = parseStyledTokens(html, baseBold, baseItalic);
            const lines = [];
            let currentLine = [];
            let currentWidth = 0;

            tokens.forEach(token => {
                if (token.isBreak) {
                    lines.push(currentLine);
                    currentLine = [];
                    currentWidth = 0;
                    return;
                }
                if (token.isSpace && currentLine.length === 0) return;

                ctx.font = getFont(size, family, token.bold, token.italic);
                const tokenWidth = ctx.measureText(token.text).width;

                if (!token.isSpace && currentWidth + tokenWidth > maxWidth && currentLine.length > 0) {
                    while (currentLine.length && currentLine[currentLine.length - 1].isSpace) {
                        currentLine.pop();
                    }
                    lines.push(currentLine);
                    currentLine = [token];
                    currentWidth = tokenWidth;
                } else {
                    currentLine.push(token);
                    currentWidth += tokenWidth;
                }
            });

            if (currentLine.length > 0) {
                while (currentLine.length && currentLine[currentLine.length - 1].isSpace) {
                    currentLine.pop();
                }
                lines.push(currentLine);
            }

            return lines;
        }

        function drawStyledLine(lineTokens, x, y, size, family) {
            let cursorX = x;
            lineTokens.forEach(token => {
                ctx.font = getFont(size, family, token.bold, token.italic);
                ctx.fillText(token.text, cursorX, y);
                cursorX += ctx.measureText(token.text).width;
            });
        }

        const titleLines = wrapStyledText(item.title, titleSize, 'Georgia, serif', maxTextWidth, true, false);
        const paragraphBlocks = item.paragraphs.map(p =>
            wrapStyledText(p, bodySize, 'system-ui, -apple-system, Segoe UI, sans-serif', maxTextWidth, false, false)
        );
        const takeawayLines = item.takeaway
            ? wrapStyledText(item.takeaway, takeawaySize, 'Georgia, serif', maxTextWidth - 48, true, true)
            : [];

        // Calculate dynamic height
        let innerHeight = 0;
        innerHeight += 54; // Pill badge + spacing
        innerHeight += titleLines.length * titleLineH + 20;
        innerHeight += 24; // Accent line + gap

        paragraphBlocks.forEach(lines => {
            innerHeight += lines.length * bodyLineH + paraGap;
        });

        if (takeawayLines.length) {
            innerHeight += takeawayLines.length * takeawayLineH + 56;
        }

        const footerHeight = 104;
        const cardH = Math.max(660, cardPadTop + innerHeight + footerHeight + cardPadBottom);
        const height = cardH + outerPad * 2;

        canvas.width = width;
        canvas.height = height;

        // ==========================================
        // 1. MODERN GRADIENT BACKGROUND + GLOW ORBS
        // ==========================================
        const bgGrad = ctx.createLinearGradient(0, 0, width, height);
        bgGrad.addColorStop(0, '#0b192c');   // Deep midnight navy
        bgGrad.addColorStop(0.5, '#112947'); // Rich royal blue
        bgGrad.addColorStop(1, '#091526');   // Dark slate
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Soft glowing blue orb (top-left)
        const orb1 = ctx.createRadialGradient(140, 120, 20, 140, 120, 420);
        orb1.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
        orb1.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = orb1;
        ctx.fillRect(0, 0, width, height);

        // Soft glowing amber/gold orb (bottom-right)
        const orb2 = ctx.createRadialGradient(width - 120, height - 120, 20, width - 120, height - 120, 450);
        orb2.addColorStop(0, 'rgba(250, 204, 21, 0.20)');
        orb2.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = orb2;
        ctx.fillRect(0, 0, width, height);

        // ==========================================
        // 2. FLOATING ROUNDED INNER CARD
        // ==========================================
        const cardY = outerPad;
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
        ctx.shadowBlur = 40;
        ctx.shadowOffsetY = 18;
        roundRect(cardX, cardY, cardW, cardH, 28);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.restore();

        // Clip top gradient accent bar to card shape
        ctx.save();
        roundRect(cardX, cardY, cardW, cardH, 28);
        ctx.clip();
        const barGrad = ctx.createLinearGradient(cardX, 0, cardX + cardW, 0);
        barGrad.addColorStop(0, '#0ea5e9'); // Bright sky blue
        barGrad.addColorStop(0.55, '#38bdf8');
        barGrad.addColorStop(1, '#facc15'); // Vibrant gold
        ctx.fillStyle = barGrad;
        ctx.fillRect(cardX, cardY, cardW, 10);
        ctx.restore();

        // ==========================================
        // 3. CONTENT INSIDE THE CARD
        // ==========================================
        const startX = cardX + cardPadX;
        let y = cardY + cardPadTop;

        // Pill badge header
        const badgeText = `SACRED WHISPERS  •  #${item.number}`;
        ctx.font = 'bold 16px system-ui, -apple-system, sans-serif';
        const badgeW = ctx.measureText(badgeText).width + 32;
        roundRect(startX, y, badgeW, 34, 17);
        ctx.fillStyle = '#e0f2fe';
        ctx.fill();
        ctx.fillStyle = '#0369a1';
        ctx.fillText(badgeText, startX + 16, y + 22.5);

        // Date beside badge (right-aligned)
        ctx.fillStyle = '#64748b';
        ctx.font = '600 17px system-ui, -apple-system, sans-serif';
        const dateText = item.displayDate.toUpperCase();
        const dateW = ctx.measureText(dateText).width;
        ctx.fillText(dateText, cardX + cardW - cardPadX - dateW, y + 23);

        y += 62;

        // Title
        ctx.fillStyle = '#0f172a';
        titleLines.forEach(line => {
            drawStyledLine(line, startX, y + titleSize * 0.85, titleSize, 'Georgia, serif');
            y += titleLineH;
        });

        // Short gradient accent bar under title
        y += 10;
        const accentGrad = ctx.createLinearGradient(startX, 0, startX + 110, 0);
        accentGrad.addColorStop(0, '#0ea5e9');
        accentGrad.addColorStop(1, '#facc15');
        roundRect(startX, y, 110, 5, 3);
        ctx.fillStyle = accentGrad;
        ctx.fill();
        y += 32;

        // Body Paragraphs
        ctx.fillStyle = '#334155';
        paragraphBlocks.forEach(lines => {
            lines.forEach(line => {
                drawStyledLine(
                    line,
                    startX,
                    y + bodySize * 0.85,
                    bodySize,
                    'system-ui, -apple-system, Segoe UI, sans-serif'
                );
                y += bodyLineH;
            });
            y += paraGap;
        });

        // Modern Takeaway Callout Box
        if (takeawayLines.length) {
            y += 6;
            const boxPadY = 18;
            const boxHeight = takeawayLines.length * takeawayLineH + boxPadY * 2;
            roundRect(startX, y, maxTextWidth, boxHeight, 14);
            ctx.fillStyle = '#f8fafc';
            ctx.fill();
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Left accent bar inside takeaway box
            roundRect(startX, y, 6, boxHeight, 3);
            ctx.fillStyle = '#0ea5e9';
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            let ty = y + boxPadY + takeawaySize * 0.85;
            takeawayLines.forEach(line => {
                drawStyledLine(line, startX + 26, ty, takeawaySize, 'Georgia, serif');
                ty += takeawayLineH;
            });
            y += boxHeight + 24;
        }

        // ==========================================
        // 4. FOOTER & MODERN GRADIENT-FRAMED AVATAR
        // ==========================================
        const footerTopY = cardY + cardH - cardPadBottom - 70;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(startX, footerTopY - 20);
        ctx.lineTo(cardX + cardW - cardPadX, footerTopY - 20);
        ctx.stroke();

        const avatarSize = 68;
        const footerCenterY = footerTopY + avatarSize / 2;
        let textStartX = startX;

        if (imgObj) {
            const avatarCX = startX + avatarSize / 2;
            const avatarCY = footerCenterY;

            // Outer gradient ring halo
            ctx.save();
            ctx.shadowColor = 'rgba(14, 165, 233, 0.25)';
            ctx.shadowBlur = 14;
            const ringGrad = ctx.createLinearGradient(
                startX, footerTopY, startX + avatarSize, footerTopY + avatarSize
            );
            ringGrad.addColorStop(0, '#0ea5e9');
            ringGrad.addColorStop(1, '#facc15');
            ctx.beginPath();
            ctx.arc(avatarCX, avatarCY, avatarSize / 2 + 4, 0, Math.PI * 2);
            ctx.fillStyle = ringGrad;
            ctx.fill();
            ctx.restore();

            // Thin white inner gap ring
            ctx.beginPath();
            ctx.arc(avatarCX, avatarCY, avatarSize / 2 + 1.5, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();

            // Circular photo crop
            ctx.save();
            ctx.beginPath();
            ctx.arc(avatarCX, avatarCY, avatarSize / 2 - 1, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();

            const scale = Math.max(avatarSize / imgObj.width, avatarSize / imgObj.height);
            const drawW = imgObj.width * scale;
            const drawH = imgObj.height * scale;
            const drawX = startX + (avatarSize - drawW) / 2;
            const drawY = footerTopY + (avatarSize - drawH) / 2;
            ctx.drawImage(imgObj, drawX, drawY, drawW, drawH);
            ctx.restore();

            textStartX = startX + avatarSize + 20;
        }

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
        ctx.fillText(plainText(item.author), textStartX, footerCenterY - 3);

        ctx.fillStyle = '#0369a1';
        ctx.font = '600 16px system-ui, -apple-system, sans-serif';
        ctx.fillText('Servants of God Arena', textStartX, footerCenterY + 21);

        // Download PNG
        if (type === 'pdf') {
    const { jsPDF } = window.jspdf;
    // Match PDF page dimensions to the canvas aspect ratio so nothing gets cut off
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
        orientation: height > width ? 'portrait' : 'landscape',
        unit: 'px',
        format: [width, height]
    });
    pdf.addImage(imgData, 'PNG', 0, 0, width, height);
    pdf.save(`Sacred-Whisper-${item.number}.pdf`);
} else {
    // Download PNG
    const link = document.createElement('a');
    link.download = `Sacred-Whisper-${item.number}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
}
    };

    if (authorImgSrc) {
        const img = new Image();
        img.onload = () => renderCanvas(img);
        img.onerror = () => {
            console.warn('Could not load author image for export:', authorImgSrc);
            renderCanvas(null);
        };
        img.src = authorImgSrc;
    } else {
        renderCanvas(null);
    }
}
 if (type === 'pdf') {
    const generatePDF = (imgObj = null) => {
        const { jsPDF } = window.jspdf;

        const pageW = 210; // Standard A4 width (mm)
        const marginX = 20;
        const maxW = pageW - marginX * 2;
        const lineHeight = 5.0;

        // Strip HTML tags for clean PDF text
        const plainText = (str) => {
            const tmp = document.createElement('div');
            tmp.innerHTML = str || '';
            return (tmp.textContent || tmp.innerText || '').trim();
        };

        // 1. Measure text first using a temporary jsPDF instance
        const measureDoc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

        measureDoc.setFont('times', 'bold');
        measureDoc.setFontSize(20);
        const titleLines = measureDoc.splitTextToSize(plainText(item.title), maxW);

        measureDoc.setFont('times', 'normal');
        measureDoc.setFontSize(11);
        const paraBlocks = item.paragraphs
            .map(p => plainText(p).trim())
            .filter(Boolean)
            .map(cleanP => measureDoc.splitTextToSize(cleanP, maxW));

        let tLines = [];
        let takeawayBoxH = 0;
        if (item.takeaway) {
            const cleanTakeaway = plainText(item.takeaway).trim();
            measureDoc.setFont('times', 'italic');
            measureDoc.setFontSize(10.5);
            tLines = measureDoc.splitTextToSize(`"${cleanTakeaway}"`, maxW - 14);
            takeawayBoxH = tLines.length * 5 + 8;
        }

        // 2. Calculate the exact total height needed
        let totalH = 22; // Top margin + header metadata
        totalH += 12;    // Space before title
        totalH += titleLines.length * 7.5 + 2; // Title
        totalH += 7;     // Divider + gap

        paraBlocks.forEach(lines => {
            totalH += lines.length * lineHeight + 2.5;
        });

        if (tLines.length) {
            totalH += 2 + takeawayBoxH + 6;
        }

        totalH += 34; // Space for author footer + bottom margin

        // Fit tightly to content (minimum 110mm so very short whispers still look balanced)
        const pageH = Math.max(110, totalH);

        // 3. Create the actual PDF with the dynamic height
        const doc = new jsPDF({
            orientation: pageH >= pageW ? 'portrait' : 'landscape',
            unit: 'mm',
            format: [pageW, pageH]
        });

        let y = 0;

        // Top editorial accent bar (Light blue + Gold)
        doc.setFillColor(14, 165, 233);
        doc.rect(0, 0, pageW * 0.72, 4, 'F');
        doc.setFillColor(250, 204, 21);
        doc.rect(pageW * 0.72, 0, pageW * 0.28, 4, 'F');

        y = 22;

        // Document Header / Metadata
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(3, 105, 161);
        doc.text(`SACRED WHISPERS  •  #${item.number}`, marginX, y);

        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 116, 139);
        doc.text(item.displayDate.toUpperCase(), pageW - marginX, y, { align: 'right' });

        y += 12;

        // Title (Classic Serif)
        doc.setFont('times', 'bold');
        doc.setFontSize(20);
        doc.setTextColor(15, 23, 42);
        doc.text(titleLines, marginX, y);
        y += titleLines.length * 7.5 + 2;

        // Subtle divider under title
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.5);
        doc.line(marginX, y, pageW - marginX, y);
        y += 7;

        // Body Paragraphs
        doc.setFont('times', 'normal');
        doc.setFontSize(11);
        doc.setTextColor(51, 65, 85);
        paraBlocks.forEach(lines => {
            doc.text(lines, marginX, y);
            y += lines.length * lineHeight + 2.5;
        });

        // Takeaway Callout Box
        if (tLines.length) {
            y += 2;
            doc.setFillColor(248, 250, 252);
            doc.setDrawColor(226, 232, 240);
            doc.roundedRect(marginX, y, maxW, takeawayBoxH, 2, 2, 'FD');

            // Left accent stripe
            doc.setFillColor(14, 165, 233);
            doc.rect(marginX, y, 1.8, takeawayBoxH, 'F');

            doc.setFont('times', 'italic');
            doc.setFontSize(10.5);
            doc.setTextColor(15, 23, 42);
            doc.text(tLines, marginX + 7, y + 6.5);
            y += takeawayBoxH + 6;
        }

        // Author Footer anchored cleanly to the bottom of the fitted page
        const footerY = pageH - 28;
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.4);
        doc.line(marginX, footerY - 6, pageW - marginX, footerY - 6);

        let textX = marginX;

        if (imgObj) {
            const size = 180;
            const c = document.createElement('canvas');
            c.width = size;
            c.height = size;
            const cctx = c.getContext('2d');
            cctx.beginPath();
            cctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
            cctx.closePath();
            cctx.clip();

            const scale = Math.max(size / imgObj.width, size / imgObj.height);
            const dw = imgObj.width * scale;
            const dh = imgObj.height * scale;
            cctx.drawImage(imgObj, (size - dw) / 2, (size - dh) / 2, dw, dh);

            doc.addImage(c.toDataURL('image/png'), 'PNG', marginX, footerY, 16, 16);
            textX = marginX + 21;
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(15, 23, 42);
        // Remove emojis and non-ASCII symbols that jsPDF's built-in fonts cannot render
const cleanAuthor = plainText(item.author)
    .replace(/[^\x20-\x7E\u00A0-\u00FF]/g, '') // keeps standard letters, numbers, punctuation, and ©
    .replace(/\s+/g, ' ')
    .trim();

doc.text(cleanAuthor, textX, footerY + 6.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(3, 105, 161);
        doc.text('Servants of God Arena', textX, footerY + 12);

        // Save dynamically sized PDF
        doc.save(`Sacred-Whisper-${item.number}.pdf`);
    };

    if (authorImgSrc) {
        const img = new Image();
        img.onload = () => generatePDF(img);
        img.onerror = () => generatePDF(null);
        img.src = authorImgSrc;
    } else {
        generatePDF(null);
    }
}
}
function renderSacredWhispers(searchQuery = '') {
    const badgeEl = document.getElementById('todayWhisperBadge');
    const dateEl = document.getElementById('whisperDate');
    const titleEl = document.getElementById('todayWhisperTitle');
    const bodyEl = document.getElementById('todayWhisperBody');
    const authorEl = document.getElementById('todayWhisperAuthor');
    const pastListEl = document.getElementById('pastWhispersList');
    const countEl = document.getElementById('searchResultCount');
    const clearBtn = document.getElementById('whisperClearBtn');

    if (!badgeEl || !titleEl || !bodyEl || !pastListEl) return;

    const todayStr = getLocalTodayString();

    const published = whispersData
        .filter(item => item.date <= todayStr)
        .sort((a, b) => b.date.localeCompare(a.date));

    if (published.length === 0) return;

    // 1. Featured Card
    const featured = published[0];
    const isToday = featured.date === todayStr;
    const featuredIdx = whispersData.indexOf(featured);

    badgeEl.textContent = isToday
        ? `Today's Whisper • #${featured.number}`
        : `Latest Whisper • #${featured.number}`;
    dateEl.textContent = featured.displayDate;
    titleEl.textContent = featured.title;

    // Author name + subtle export buttons
    authorEl.innerHTML = `
        <span>${featured.author}</span>
        <div class="whisper-export-actions">
            <button type="button" onclick="exportWhisper(${featuredIdx}, 'image')" title="Download as Image">Save Image</button>
            <button type="button" onclick="exportWhisper(${featuredIdx}, 'pdf')" title="Download as PDF">Save PDF</button>
        </div>
    `;

    bodyEl.innerHTML = featured.paragraphs
        .map(p => `<p>${p}</p>`)
        .join('') +
        (featured.takeaway ? `<p class="devotional-takeaway">${featured.takeaway}</p>` : '');

    // 2. Archive Filtering
    let archived = published.slice(1);
    const query = searchQuery.trim().toLowerCase();

    if (query) {
        archived = archived.filter(item => {
            const seriesName = getSeriesName(item).toLowerCase();
            const fullText = [
                item.number,
                item.title,
                item.displayDate,
                seriesName,
                item.takeaway || '',
                ...item.paragraphs
            ].join(' ').toLowerCase();
            return fullText.includes(query);
        });

        if (countEl) {
            countEl.hidden = false;
            countEl.textContent = `Showing ${archived.length} result${archived.length === 1 ? '' : 's'} for "${searchQuery.trim()}"`;
        }
        if (clearBtn) clearBtn.hidden = false;
    } else {
        if (countEl) countEl.hidden = true;
        if (clearBtn) clearBtn.hidden = true;
    }

    if (archived.length === 0) {
        pastListEl.innerHTML = query
            ? `<p class="archive-hint">No whispers matched "<strong>${searchQuery.trim()}</strong>". Try a different keyword or series name.</p>`
            : `<p class="archive-hint">Previous devotionals will appear here automatically after each day ends.</p>`;
        return;
    }

    // 3. Group by Series
    const seriesMap = new Map();
    archived.forEach(item => {
        const seriesName = getSeriesName(item);
        if (!seriesMap.has(seriesName)) {
            seriesMap.set(seriesName, []);
        }
        seriesMap.get(seriesName).push(item);
    });

    // Save map so the "Load More" buttons can pull the next batch
    window.currentSeriesMap = seriesMap;

    // 4. Render Series Dropdowns with initial batch
    let html = '';
    let seriesIndex = 0;

    seriesMap.forEach((items, seriesName) => {
        const isSearching = Boolean(query);
        const visibleItems = isSearching ? items : items.slice(0, EPISODES_PER_PAGE);
        const remaining = items.length - visibleItems.length;
        html += `
            <div class="series-group ${isSearching ? 'open' : ''}" data-series-name="${encodeURIComponent(seriesName)}" data-loaded="${visibleItems.length}">
                <button type="button" class="series-toggle" aria-expanded="${isSearching}">
                    <span class="series-title-group">
                        <span class="series-name">${seriesName}</span>
                        <span class="series-count">${items.length} episode${items.length === 1 ? '' : 's'}</span>
                    </span>
                    <span class="series-chevron">▾</span>
                </button>
                <div class="series-content" style="${isSearching ? 'display: block;' : ''}">
                    <div class="series-items-list">
                        ${visibleItems.map(buildEpisodeHTML).join('')}
                    </div>
                    ${remaining > 0 ? `
                        <button type="button" class="load-more-btn">
                            Load More (${remaining} remaining)
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
        seriesIndex++;
    });

    pastListEl.innerHTML = html;
    attachArchiveListeners();
}

function attachEpisodeToggleListener(button) {
    button.addEventListener('click', () => {
        const item = button.closest('.archive-item');
        const content = item.querySelector('.archive-content');
        const isOpen = item.classList.contains('open');

        // Close other open whispers inside the same series
        const parentSeries = item.closest('.series-content');
        parentSeries.querySelectorAll('.archive-item.open').forEach(openItem => {
            if (openItem !== item) {
                openItem.classList.remove('open');
                openItem.querySelector('.archive-toggle').setAttribute('aria-expanded', 'false');
                openItem.querySelector('.archive-content').style.maxHeight = null;
            }
        });

        if (isOpen) {
            item.classList.remove('open');
            button.setAttribute('aria-expanded', 'false');
            content.style.maxHeight = null;
        } else {
            item.classList.add('open');
            button.setAttribute('aria-expanded', 'true');
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });
}

function attachArchiveListeners() {
    // Series Dropdown Toggles
    document.querySelectorAll('.series-toggle').forEach(button => {
        button.addEventListener('click', () => {
            const group = button.closest('.series-group');
            const content = group.querySelector('.series-content');
            const isOpen = group.classList.contains('open');

            if (isOpen) {
                group.classList.remove('open');
                button.setAttribute('aria-expanded', 'false');
                content.style.display = 'none';
            } else {
                group.classList.add('open');
                button.setAttribute('aria-expanded', 'true');
                content.style.display = 'block';
            }
        });
    });

    // Individual Whisper Accordion Toggles
    document.querySelectorAll('.archive-toggle').forEach(attachEpisodeToggleListener);

    // Load More Buttons
    document.querySelectorAll('.load-more-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const group = btn.closest('.series-group');
            const seriesName = decodeURIComponent(group.dataset.seriesName);
            const items = window.currentSeriesMap?.get(seriesName) || [];
            const currentlyLoaded = parseInt(group.dataset.loaded, 10) || 0;
            const nextBatch = items.slice(currentlyLoaded, currentlyLoaded + EPISODES_PER_PAGE);

            const listContainer = group.querySelector('.series-items-list');
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = nextBatch.map(buildEpisodeHTML).join('');

            // Append new items and attach accordion listeners only to the new ones
            Array.from(tempDiv.children).forEach(newItem => {
                listContainer.appendChild(newItem);
                attachEpisodeToggleListener(newItem.querySelector('.archive-toggle'));
            });

            const newLoadedCount = currentlyLoaded + nextBatch.length;
            group.dataset.loaded = newLoadedCount;

            const remaining = items.length - newLoadedCount;
            if (remaining > 0) {
                btn.textContent = `Load More (${remaining} remaining)`;
            } else {
                btn.remove(); // Hide button once all episodes in this series are shown
            }
        });
    });
}

// Copy Today's Whisper to Share
const copyWhisperBtn = document.getElementById('copyWhisperBtn');
if (copyWhisperBtn) {
    copyWhisperBtn.addEventListener('click', () => {
        const title = document.getElementById('todayWhisperTitle')?.innerText || '';
        const paragraphs = Array.from(document.querySelectorAll('#todayWhisperBody p'))
            .map(p => p.innerText)
            .join('\n\n');
        // Grab only the author name span so button labels aren't copied into WhatsApp
        const author = document.querySelector('#todayWhisperAuthor span')?.innerText
            || document.getElementById('todayWhisperAuthor')?.innerText
            || '';

        const shareText = `*SACRED WHISPERS — Servants of God Arena*\n\n*${title}*\n\n${paragraphs}\n\n${author}`;

        navigator.clipboard.writeText(shareText).then(() => {
            const originalText = copyWhisperBtn.textContent;
            copyWhisperBtn.textContent = 'Copied ✓';
            setTimeout(() => {
                copyWhisperBtn.textContent = originalText;
            }, 2500);
        });
    });
}

// =========================================
// SEARCH & CLEAR LISTENERS
// =========================================
const whisperSearchInput = document.getElementById('whisperSearchInput');
const whisperClearBtn = document.getElementById('whisperClearBtn');

if (whisperSearchInput) {
    whisperSearchInput.addEventListener('input', (e) => {
        renderSacredWhispers(e.target.value);
    });
}

if (whisperClearBtn) {
    whisperClearBtn.addEventListener('click', () => {
        if (whisperSearchInput) {
            whisperSearchInput.value = '';
            whisperSearchInput.focus();
        }
        renderSacredWhispers('');
    });
}

// Initialize Sacred Whispers on page load
renderSacredWhispers();
// Run immediately on load, then update every second
updateCountdown();
setInterval(updateCountdown, 1000);