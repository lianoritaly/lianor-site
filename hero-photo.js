(() => {
  'use strict';
  const frame = document.querySelector('.course-hero-photo');
  if (!frame) return;

  const photos = [
    {"file":"01-beige-sweater-girl-preparing-for-the-c1-advanced.webp","it":"Una persona segue una lezione al portatile con le cuffie","en":"A learner wearing a headset takes a lesson on a laptop"},
    {"file":"02-blonde-teenage-girl-preparing-for-the-b2-first.webp","it":"Una studentessa usa il portatile seduta sul letto","en":"A student uses a laptop while sitting on a bed"},
    {"file":"03-career-guy-learning-english-in-bed.webp","it":"Una persona studia al portatile in camera da letto","en":"A learner studies on a laptop in a bedroom","focus":"72% 50%"},
    {"file":"04-career-man-practicing-english-at-home.webp","it":"Un uomo studia al portatile al tavolo di casa","en":"A man studies on a laptop at his kitchen table"},
    {"file":"05-career-professional-preparing-for-b2-certificate.webp","it":"Un uomo usa il portatile in cucina","en":"A man uses a laptop in his kitchen"},
    {"file":"06-career-woman-studying-english-online.webp","it":"Una donna prende appunti accanto al portatile","en":"A woman takes notes beside her laptop","focus":"72% 50%"},
    {"file":"07-checkered-shirt-guy-preparing-english-exam.webp","it":"Un uomo studia al portatile in soggiorno","en":"A man studies on a laptop in his living room","focus":"58% 50%"},
    {"file":"08-creative-girl-preparing-for-the-english-exam.webp","it":"Una donna con gli occhiali studia al portatile","en":"A woman wearing glasses studies on a laptop"},
    {"file":"09-elegant-girl-studying-english.webp","it":"Una donna saluta durante una videochiamata serale","en":"A woman waves during an evening video call","focus":"64% 50%"},
    {"file":"10-gray-shirt-boy-preparing-for-cambridge-exams.webp","it":"Uno studente legge un libro accanto al portatile","en":"A student reads a book beside his laptop","focus":"42% 50%"},
    {"file":"11-green-sweater-girl-videocalling-preparing-for-the-b2-first.webp","it":"Una donna con gli auricolari studia a un tavolo","en":"A woman wearing earbuds studies at a table"},
    {"file":"12-light-blue-shirt-boy-studying-english.jpg","it":"Un uomo con le cuffie saluta durante una lezione online","en":"A man wearing headphones waves during an online lesson","focus":"60% 50%"},
    {"file":"13-man-studying-english-in-bed.webp","it":"Un uomo studia con un libro e un portatile sul letto","en":"A man studies with a book and a laptop on his bed","focus":"40% 50%"},
    {"file":"14-olive-sweater-girl-studying-english-at-home-on-the-couch.webp","it":"Una donna prende appunti sul divano","en":"A woman takes notes on her sofa","focus":"62% 50%"},
    {"file":"15-university-student-girl-studying-english.webp","it":"Una studentessa con le cuffie segue una lezione da casa","en":"A student wearing headphones takes a lesson from home"},
    {"file":"16-videocall-to-study-english-in-bed.webp","it":"Un portatile con una videochiamata e un quaderno di appunti","en":"A laptop showing a video call beside a notebook","focus":"28% 50%"},
    {"file":"17-white-aesthetic-girl-preparing-for-the-c2-proficiency.webp","it":"Una donna usa un portatile e un quaderno a casa","en":"A woman uses a laptop and notebook at home","focus":"60% 50%"},
    {"file":"18-young-girl-learning-english-at-home-relaxing.webp","it":"Una studentessa con le cuffie scrive accanto al portatile","en":"A student wearing headphones writes beside her laptop"}
  ];
  const fallback = photos.find(photo => photo.file === "12-light-blue-shirt-boy-studying-english.jpg");
  const language = document.documentElement.lang === 'it' ? 'it' : 'en';
  const directory = new URL('assets/course-hero/', document.currentScript.src);
  const key = 'lianor.courseHero.lastPhoto';
  let previous;
  try {
    previous = sessionStorage.getItem(key);
  } catch {
    // Rotation still works when storage is disabled.
  }
  const choices = photos.filter(photo => photo.file !== previous);
  const selected = choices[Math.floor(Math.random() * choices.length)];
  const image = new Image();
  image.decoding = 'async';
  image.fetchPriority = 'high';

  function show(photo) {
    image.alt = photo[language];
    image.style.objectPosition = photo.focus || '50% 50%';
    image.src = new URL(photo.file, directory).href;
  }

  if (selected !== fallback) {
    image.addEventListener('error', () => show(fallback), { once: true });
  }
  image.addEventListener('load', () => {
    try {
      sessionStorage.setItem(key, image.src.split('/').pop());
    } catch {
      // The image stays visible even if storage is unavailable.
    }
  }, { once: true });
  frame.append(image);
  show(selected);
})();
