
const entries = [
    {
      category: "FLOWERS & LITTLE THINGS",
      question: "If Nayyab were a flower...",
      answer: "Rose",
      image: "Rose.jpeg",
      quote: "وہ تو خوش بو ہے ہواؤں میں بکھر جائے گا\nمسئلہ پھول کا ہے پھول کدھر جائے گا",
      message: `Hehe poetry ati nahi hy mujhe google se li hy to ignore krna 🫣 ji janab agr mein apko kisi flower ke sath imagine karun definitely wo rose hi ho ga.. reason bhi batati hn mein cuz dekhen na rose jo bhi pakarta hy wo dekh kr hi khush ho jata itna payara lagta hy itna beautiful hota to aise hi janab ap hi hain apse jo bhi baat kare ga ya mile ga bht khush ho jaye ga apki nature hi aisi hy..`
    },
    {
      category: "CARTOON WORLD",
      question: "If Nayyab were a cartoon character...",
      answer: "Tweety",
      image: "Tweety.jpeg",
      quote: "Don't mess with me.. i have a bag of marshmallows and i know how to throw 😎",
      message: `Haha tweety ki line hy.. okk to mein cartoon character ke sath imagine karun to wo tweety ho gi itni adorable sweet si cute si hy just like u jnab.. ap bhi itni adorable cute sweet si hain.. aur apki habits bhi cute si funny si tweety jesi hi hain 🤌😂`
    },
    {
      category: "SWEET LITTLE THINGS",
      question: "If Nayyab were a dessert...",
      answer: "Chocolate",
      image: "Chocolate.jpeg",
      quote: "All you need is love. But a little chocolate now and then doesn't hurt...",
      message: `Ye line bhi google se li hy 😂 wese to mujhe sweets hi nahi pasand but dessert mein imagine krna ho to wo chocolate hi hy yara... mujhe aur kuch bhi nahi pasand chocolate pasand hy aur obviously ap meri fvrt ho to yes chocolate hi achi hy 🫣`
    },
    {
      category: "FAIRYTALE PAGES",
      question: "If Nayyab were a Disney princess...",
      answer: "Cinderella",
      image: "Cinderella.jpeg",
      quote: "No matter how your heart is grieving, if you keep on believing, the dream that you wish will come true..",
      message: `Ye achi quote lagi thi mujhe..👉👈 wese to ye bht difficult tha mere liye koi ek disney princess choose karna ab apki personality ke sath sab hi imagine ho rahi thi kaya krti mein 😜 apki itni attractive itni achi personality to hy ab banda kese choose kare yara.. btw apki fvrt konsi hy..?? Wese to mujhe rapunzel frozen ye bhi achi lagti but cinderella thk hy 😁`
    },
    {
      category: "SEASONS",
      question: "If Nayyab were a season...",
      answer: "Winters",
      image: "Winters.jpeg",
      quote: "There's nothing better than curling up with a good book and sitting in front of the fire on winter evenings..",
      message: `Ohh its winters yara no doubt iss mein to sochne ki need hi nahi thi.. mine winter gurl.. mine january gurl.. ab to meine kuch kehna hi nahi hy apka birth month hi bht goated hy apne to phir hona hi hy na 🫠`
    },
    {
      category: "WEATHER NOTES",
      question: "If Nayyab were a kind of weather...",
      answer: "Rainy Weather",
      image: "Rainy_Weather.jpeg",
      quote: "Rainy days should be spent at home with a cup of tea and a good book..",
      message: `Rainy weather obviously.. agr baarish wala weather ho na then jo marzi ho jaye mera mood bht acha rehta hy.. same as agr meri apse baat ho jaye then bss phir mood jitn abhi kharab ho khud hi thk ho jata hy..🥰 yara wese i m thinking means kese ho sakta aisa itni dur se kese mood thk kr deti ap mera sochne wali baat to hy 👀`
    },
    {
      category: "THE WILD SIDE",
      question: "If Nayyab were an animal...",
      answer: "Lion",
      image: "Lion.jpeg",
      quote: "One day's life of a lion is preferable to hundred years of a jackal..",
      message: `Hehe i know bht purnai line hy but yehi mili mujhe.. ab lion itna strong hy king of the jungle hy.. to jnab u r also very strong i know.. aur ab king to nahi 😂 queen to zaroor ho jnab ap...`
    },
    {
      category: "BIRDS & FREEDOM",
      question: "If Nayyab were a bird...",
      answer: "Eagles",
      image: "Eagles.jpeg",
      quote: "The Eagle does not escape the storm. The Eagle simply uses the storm to lift it higher...",
      message: `Hehe wese to parrots bhi bht pasand hain mujhe but agr apke according imagine krna to eagle.. yess.. actually reason mujhe bhi nahi pata 😅 bss imagine krna na meine apni fvrt cheeezon se to bss thk hy btw ap bhi batao na konsa bird pasand hy apko.. wese mujhe na inn sab cheezon se dar bhi bht lagta hy even cat se bhi lagta hy aisi sab cheezon se lagta hy bss dur dur se achi lagti hain..`
    },
    {
      category: "WINGS OF CHANGE",
      question: "If Nayyab were a butterfly...",
      answer: "Butterfly",
      image: "Butterfly.jpeg",
      quote: "What the caterpillar calls the end of the world the master calls a butterfly..",
      message: `Wese butterfly meine kun add kiya mujhe bhi nahi samjh ayi.. bss kr diya 👉👈 kher yara now i m feeling nahi kuch nahi choren isse.. butterflies wese hi bht payari lagti hain mujhe.. aur ap to obviously ho hi.. allah allah pata nhi kaya kaya likh rahi hn mein.. bss samjh jaye na ab khud hi..`
    },
    {
      category: "COLOURS",
      question: "If Nayyab were a colour...",
      answer: "Purple",
      image: "Purple_Colour.jpeg",
      quote: "I think it pisses God off if you walk by the color purple in a field somewhere and don't notice it..",
      message: `Wese to mera fvrt black aur white hy.. but inn colours ke baad Purple pasand hy mujhe... to apko imagine mein purple colour sath karun gi.. mera fvrt hy na i don't know apko kesa lagta hy.. uff pata nhi video bana rahi ajeeb si feelings aa rahi iss edit se.. apko i don't know kesi lage gi...`
    },
    {
      category: "PRECIOUS THINGS",
      question: "If Nayyab were a gemstone...",
      answer: "Diamond",
      image: "Diamond.jpeg",
      quote: "Guard well your spare moments... they will become the brightest gems in a useful life..",
      message: `No doubt its diamond.. ap kisi diamond se kam ho kaya.. ap mere liye aisa diamond ho jise lifetime mein apne pass hi rakhna chahti hn save kr ke.. yara u know ye baat pehle bhi batayi hui hy meine again bata rahi meri bht si frnds hain but u r very special for me.. meri apse hi daily baat hoti hy warna even jo meri dusri frnds hain unse 1 1 week baad krti hn wo bhi zayada tar reels mein 😂`
    },
    {
      category: "LITTLE SIPS",
      question: "If Nayyab were a drink...",
      answer: "Chocolate Shake",
      image: "Chocolate_Shake.jpeg",
      quote: "It’s delicious; it’s shake-ilicious!",
      message: `Hehe ab drinks bhi zyada pasand nahi hain mujhe nahi peeti zyada ap bhi sochti ho gi kitni ajeeb choice hy meri 🤌 kher.. chocolate shake abhi bhi pee leti hn agr mood ho to.. to drinks mein hi psand hy aur apko issi ke sath imagine karun gi na.. shake bhi sweet hy ap bhi sweet ho.. bht lamba nahi kahun gi just i want to say thanku for always being there for me..🥰`
    },
    {
      category: "FRUITS & FAVOURITES",
      question: "If Nayyab were a fruit...",
      answer: "Mango",
      image: "Mango.jpeg",
      quote: "You don't throw rocks at a green mango..",
      message: `Fruits mein only ek hi fruit pasand hy mujhe wo bhi mango bss.. aur apka bhi to fvrt hy.. hehe same same.. kaya hi baat hy.. jab mein mango khati hn na kisi ke share nahi krti mein same as apko kun share karun mein kisi aur ke sath.. possessive nahi ho rahi bss bata rahi 😅`
    },
    {
      category: "PLACES THAT FEEL LIKE HOME",
      question: "If Nayyab were a city...",
      answer: "Islamabad",
      image: "Islamabad.jpeg",
      quote: "A city that quietly grows on you until it feels irreplaceable...",
      message: `Ahhh its Islamabad yara.. mera most fvrt starting se hi aur ab to aur special ho gaya hy kuch logon ka home city hy kese special nahi ho ga.. pehle mujhe pasand tha aur ab to mera fvrt hy yara..🫠`
    },
    {
      category: "BEAUTIFUL VIEWS",
      question: "If Nayyab were a landscape...",
      answer: "Babusar Top",
      image: "Babusartop_Landscape.jpeg",
      quote: "The landscape belongs to the person who looks at it..",
      message: `Yara ye jo landscape hy na babudar top ka yara mein only ek dafa hi gayi thi yahan but bht bht pyare scenes hain yahan.. mera fvrt hy.. kabhi ek sath jaye hum kabhi to kitna maza aye ga.. kher ye to bss soch hi sakti hn mein.. delulu mein hi pura ho sakta ye only 😂`
    },
    {
      category: "QUIET MOMENTS",
      question: "If Nayyab were a time of day...",
      answer: "Night Time",
      image: "Night_Time.jpeg",
      quote: "As the night gets dark, let your worries fade. Sleep peacefully knowing you've done all you can do for today...",
      message: `Haha as u know night time.. mine fvrt.. kaya hi baat hy iss time ki to.. peaceful hota hy blkl free time.. baat bhi to zayada apse issi time hoti na.. that's why best time for me...🥰`
    },
    {
      category: "A LITTLE FOOD FOR THOUGHT",
      question: "If Nayyab were a food...",
      answer: "Biryani",
      image: "Biryani.jpeg",
      quote: "You are a biryani, my friend—don't let anyone treat you like plain rice..",
      message: `Ye line such mein bht achi lagi mujhe.. aur apko kehna bhi chahti hn mein u r so special if koi apse rude ho apko importance na de apko need hi nahi hy uss se baat krne ki.. kisi ki bhi baat se hurt hone ki need nahi hy agr kisi ki baat buri lage ussi time usse bata do ya again baat krne ki need hi nahi hy..✌️`
    },
    {
      category: "MUSIC & MELODIES",
      question: "If Nayyab were a musical instrument...",
      answer: "Guitar",
      image: "Guitar.jpeg",
      quote: "Speed is a byproduct of good, slow practice..",
      message: `Guitar acha lagta yara.. guitar aur piano dono beshak use krne dono hi nahi ate.. but ye ache hain.. ek baat yaad ayi yara kal apne ek voice kiya tha meine shyd uska reply nahi diya tha mujhe laga meine de diya hy but shyd nahi diya tha jo ap bata rahi thi ek jo api thi jinse apki baat hoti thi aur agr koi reel wagera choices wali apko send krti thi to wo daant deti thi apko.. bacha then kaya hua jo hona tha ho gaya na ab again kun sochna uske bare mein ap mujhe koi bhi jesi marzi jo apka dil kare ap freely send kar sakti ho mujhe.. mein nahi daantu gi even mein daant hi nahi sakti apko.. pata nahi kun starting se hi aisa hy.. chahe jo mrzi ho jaye han naraz ho jati but daant nahi sakti apko kabhi bhi 😁`
    },
    {
      category: "ALWAYS CLOSE",
      question: "If Nayyab were a piece of jewellery...",
      answer: "Pendant",
      image: "Pendant.jpeg",
      quote: "Always with me..",
      message: `Yup pendant wese to bracelets bhi bht pasand hain mujhe rings bhi but agr imagine krna ho to pendant.. ye hamesha mein pehn kr rakhti hn.. chahe kuch bhi ho jaye.. hamesha mere sath rehta hy.. just like you janab.. u know what ap aisi person ho jiske bare mein mein rozana sochti hn.. jab uth ti hn na apka khayal to lazmi ata hy janab 🤗`
    },
    {
      category: "PEOPLE WE ADMIRE",
      question: "If Nayyab reminded me of an actress...",
      answer: "Nancy Jewel Mcdonie",
      image: "Nancy.jpeg",
      quote: "A little reminder of someone pretty and gorgeous...",
      message: `If u were like an actress then definitely i choose nancy.. ye fvrt hy meri.. aur ap to ho hi like her pretty and gorgeous 🫣`
    },
    {
      category: "THE MOST IMPORTANT PAGE",
      question: "If Nayyab were one beautiful thing...",
      answer: "Friendship",
      image: "Frndship.jpeg",
      quote: "True friends are never apart, maybe in distance but never in heart..",
      message: `Uff its always Frndship yara... agr mujhe 1000 times bhi frnd choose krne ki opportunity mile gi mein 1000 times hi apko karun gi.. yr uss pe mein bht kuch likhna chahti thi but pata nhi ajeeb si tabiyat ho rahi mood bhi ajeeb sa ho raha meine te video ahista ahista banayi hy jab start ki thi mood bht acha tha yr but ab kuch aisa scene ho gaya hy mood khrab ho gaya hy bht zyada kher jane de isse bss khush rahe yr.. Allah apko hamesha khush rakhe apki har dua puri ho.. koi bhi pareshani na aye ap tak.. ameen... sorry yara agr ye last wala ajeeb lage to...`
    }
  ];
  
  const coverScreen = document.getElementById("coverScreen");
  const journalScreen = document.getElementById("journalScreen");
  const endingScreen = document.getElementById("endingScreen");
  
  const openJournalBtn = document.getElementById("openJournal");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const restartBtn = document.getElementById("restartBtn");
  
  const journalPage = document.getElementById("journalPage");
  const pageCategory = document.getElementById("pageCategory");
  const pageNumber = document.getElementById("pageNumber");
  const questionLine = document.getElementById("questionLine");
  const answerTitle = document.getElementById("answerTitle");
  const answerImage = document.getElementById("answerImage");
  const messageText = document.getElementById("messageText");
  const imageFrame = document.getElementById("imageFrame");
  const messageArea = document.getElementById("messageArea");
  
  const headerCount = document.getElementById("headerCount");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const sideNote = document.getElementById("sideNote");
  const tapHint = document.getElementById("tapHint");
  
  let currentPage = 0;
  let isAnimating = false;
  
  const sideNotes = [
    "a little memory in bloom",
    "a tiny piece of fun",
    "sweet like a little treat",
    "once upon a little dream",
    "a season to remember",
    "rainy day thoughts",
    "strong in her own way",
    "made to rise higher",
    "a little flutter of joy",
    "painted in your favourite shade",
    "one of a kind",
    "a sweet little sip",
    "same same, always",
    "some places feel special",
    "somewhere we should go",
    "the quietest favourite",
    "never settle for plain rice",
    "a melody of memories",
    "close, always",
    "a little sparkle",
    "the page that means the most"
  ];
  
  function showPage(index, animate = true) {
    if (index < 0 || index >= entries.length || isAnimating) return;
  
    currentPage = index;
    const entry = entries[index];
  
    journalPage.className = "journal-page";
    imageFrame.classList.remove("image-enter");
    messageText.className = "message-text";
    messageArea.className = "message-area";
  
    if (animate) {
      isAnimating = true;
      journalPage.classList.add("page-enter");
    }
  
    pageCategory.textContent = entry.category;
    pageNumber.textContent = String(index + 1).padStart(2, "0");
    questionLine.textContent = entry.question;
    answerTitle.textContent = entry.answer;
    answerImage.src = entry.image;
    answerImage.alt = entry.answer;
    messageText.textContent = `${entry.quote}\n\n${entry.message}`;
  
    if (index === 0) {
      messageText.classList.add("urdu");
    }
  
    journalPage.classList.add(`anim-${index + 1}`);
  
    headerCount.textContent = `PAGE ${String(index + 1).padStart(2, "0")} / 21`;
    progressText.textContent = `${index + 1} of 21`;
    progressFill.style.width = `${((index + 1) / entries.length) * 100}%`;
  
    sideNote.textContent = sideNotes[index];
  
    prevBtn.disabled = index === 0;
    nextBtn.textContent = index === entries.length - 1 ? "✧" : "→";
    tapHint.textContent = index === entries.length - 1
      ? "One last page before the surprise ♡"
      : "Take your time. There's no rush ♡";
  
    // Picture reveal follows the title.
    setTimeout(() => {
      imageFrame.classList.add("image-enter");
    }, animate ? 250 : 0);
  
    // Release the page transition lock.
    setTimeout(() => {
      isAnimating = false;
    }, animate ? 750 : 0);
  }
  
  function openJournal() {
    coverScreen.classList.add("hidden");
    journalScreen.classList.remove("hidden");
    endingScreen.classList.add("hidden");
    showPage(0, false);
  }
  
  function nextPage() {
    if (isAnimating) return;
  
    if (currentPage < entries.length - 1) {
      showPage(currentPage + 1);
    } else {
      journalScreen.classList.add("hidden");
      endingScreen.classList.remove("hidden");
    }
  }
  
  function previousPage() {
    if (isAnimating) return;
  
    if (currentPage > 0) {
      showPage(currentPage - 1);
    }
  }
  
  function restartJournal() {
    endingScreen.classList.add("hidden");
    coverScreen.classList.remove("hidden");
    journalScreen.classList.add("hidden");
    currentPage = 0;
  }
  
  openJournalBtn.addEventListener("click", openJournal);
  nextBtn.addEventListener("click", nextPage);
  prevBtn.addEventListener("click", previousPage);
  restartBtn.addEventListener("click", restartJournal);
  
  // Keyboard navigation for laptop/desktop.
  document.addEventListener("keydown", (event) => {
    if (!journalScreen.classList.contains("hidden")) {
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        nextPage();
      }
  
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previousPage();
      }
    }
  });
  
  // Swipe navigation for mobile.
  let touchStartX = 0;
  let touchEndX = 0;
  
  journalPage.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });
  
  journalPage.addEventListener("touchend", (event) => {
    touchEndX = event.changedTouches[0].screenX;
    const difference = touchEndX - touchStartX;
  
    if (Math.abs(difference) > 65) {
      if (difference < 0) {
        nextPage();
      } else {
        previousPage();
      }
    }
  }, { passive: true });
  
  // Preload all journal photos for smoother transitions.
  entries.forEach((entry) => {
    const img = new Image();
    img.src = entry.image;
  });
  