(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const menuContainer = document.createElement('div');
    menuContainer.className = 'reveal-menu';
    
    const btn = document.createElement('button');
    btn.className = 'reveal-menu-button';
    btn.innerText = 'Меню';
    
    const listContainer = document.createElement('div');
    listContainer.className = 'reveal-menu-list';
    
    const ul = document.createElement('ul');
    listContainer.appendChild(ul);
    
    menuContainer.appendChild(btn);
    menuContainer.appendChild(listContainer);
    document.body.appendChild(menuContainer);

    btn.onclick = () => {
      if (listContainer.style.display === 'none' || listContainer.style.display === '') {
        listContainer.style.display = 'block';
        ul.innerHTML = '';
        const slides = document.querySelectorAll('.reveal .slides > section');
        slides.forEach((section, index) => {
          let title = section.getAttribute('data-menu-title') || `Слайд ${index + 1}`;
          if (!section.getAttribute('data-menu-title')) {
             const h = section.querySelector('h1, h2, h3');
             if (h) title = h.innerText;
          }
          const li = document.createElement('li');
          li.innerText = title;
          li.onclick = () => {
            Reveal.slide(index);
            listContainer.style.display = 'none';
          };
          ul.appendChild(li);
        });
      } else {
        listContainer.style.display = 'none';
      }
    };
  });
})();