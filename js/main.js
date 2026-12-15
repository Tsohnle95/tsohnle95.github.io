console.log('hello world!');

const projects = [
  {
    href: 'parentcare.html', 
    title: 'ParentCare', 
    image: 'img/main-parentcare.png', 
    desc: 'A website and searchable library of 700+ resources for an Edmonton non-profit supporting bereaved families.'
  },
  
  {
    href: 'umbra.html', 
    title: 'Umbra', 
    image: 'img/main-chatbot.png', 
    desc: 'A full-stack chatbot with streaming replies and conversation history, built without a framework.'
  },
  
  {
    href: 'vela.html', 
    title: 'Vela', 
    image: 'img/main-vela.png', 
    desc: 'A native macOS workspace built in Rust for editing code, working with agents and reviewing changes.'
  },
  
  {
    href: 'rebind.html', 
    title: 'Rebind', 
    image: 'img/rebind.png', 
    desc: 'A macOS app for adjusting mouse sensitivity, lighting and keyboard shortcuts on wired SteelSeries and Corsair devices.'
  },
  
  {
    href: 'luno.html', 
    title: 'Luno', 
    image: 'img/main-luno.png', 
    desc: 'An offline-first music player for exploring a local music collection.'
  },
  
  {
    href: 'luno-mobile.html', 
    title: 'Luno Mobile', 
    image: 'img/main-luno-mobile.jpg', 
    desc: 'An Android music player for listening to tracks stored on your phone.'
  },

  {
    href: 'handy-terminal.html',
    title: 'HandyTerminal',
    image: 'img/handy-thumb.png',
    desc: 'A drop-down macOS terminal that keeps shell sessions running while the panel is hidden.'
  },

  {
    href: 'parakeet-keyboard.html',
    title: 'Parakeet Keyboard',
    image: 'img/parakeet-letters.png',
    desc: 'An Android keyboard fork that transcribes speech offline and inserts the result at the cursor.'
  },

  {
    href: 'snapnote.html',
    title: 'SnapNote',
    image: 'img/snapnote-window.png',
    desc: 'A floating macOS editor for marking up a screenshot and saving a note alongside it.'
  },

  {
    href: 'soundbar.html',
    title: 'Soundbar',
    image: 'img/soundbar.png',
    desc: 'A macOS menu bar mixer with separate app sliders, mute controls and a master volume.'
  },

  {
    href: 'dinobase.html',
    title: 'The DinoBase',
    image: 'img/landing.png',
    desc: 'A searchable dinosaur catalogue with a protected area for managing entries.'
  },
]

const projectList = document.querySelector('.project-list');
if (projectList) {
  projectList.innerHTML = projects.map(p => `
    <a href="${p.href}">
    <img class="shot radius" src="${p.image}" alt="">
    <div><b>${p.title}</b><p>${p.desc}</p></div>
    </a>`).join('');
}





