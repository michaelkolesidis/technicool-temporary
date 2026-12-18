 let currentPanel = null;

      function openPanel(name) {
        if (currentPanel === name) {
          closePanel(name);
          return;
        }

        if (currentPanel) {
          const prev = document.getElementById('panel-' + currentPanel);
          gsap.to(prev, {
            y: '-100%',
            duration: 0.4,
            ease: 'power3.in',
            onComplete: () => {
              prev.style.visibility = 'hidden';
            },
          });
          document
            .getElementById('btn-' + currentPanel)
            .classList.remove('active');
        }

        currentPanel = name;
        const panel = document.getElementById('panel-' + name);
        panel.style.visibility = 'visible';
        panel.scrollTop = 0;

        gsap.fromTo(
          panel,
          { y: '-100%' },
          { y: '0%', duration: 0.75, ease: 'power4.out' },
        );

        document.getElementById('btn-' + name).classList.add('active');
      }

      function closePanel(name) {
        if (currentPanel !== name) return;
        const panel = document.getElementById('panel-' + name);
        gsap.to(panel, {
          y: '-100%',
          duration: 0.5,
          ease: 'power3.in',
          onComplete: () => {
            panel.style.visibility = 'hidden';
          },
        });
        document.getElementById('btn-' + name).classList.remove('active');
        currentPanel = null;
      }

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && currentPanel) closePanel(currentPanel);
      });