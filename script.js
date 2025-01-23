document.addEventListener('DOMContentLoaded', () => {
  const backpackContainer = document.querySelector('.backpack-container');
  const backpackGrid = document.querySelector('.backpack-grid');
  const SLOTS = 28;

  // Create slots
  for (let i = 0; i < SLOTS; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.setAttribute('data-slot', i);
    
    // Add click handler
    slot.addEventListener('click', () => {
      handleSlotClick(slot);
    });
    
    backpackGrid.appendChild(slot);
  }

  // Make the container draggable
  interact(backpackContainer).draggable({
    inertia: true,
    modifiers: [
      interact.modifiers.restrictRect({
        restriction: 'parent',
        endOnly: true
      })
    ],
    listeners: {
      move: dragMoveListener
    }
  });

  // Make the container resizable
  interact(backpackContainer).resizable({
    edges: { right: '.resize-handle', bottom: '.resize-handle' },
    listeners: {
      move: resizeMoveListener
    },
    modifiers: [
      interact.modifiers.restrictSize({
        min: { width: 300, height: 300 }
      }),
      interact.modifiers.aspectRatio({
        ratio: 1.2,
        modifiers: [
          interact.modifiers.restrictSize({
            min: { width: 300, height: 300 }
          })
        ]
      })
    ],
    inertia: true
  });

  // Store the initial position and size
  backpackContainer.style.transform = 'translate(50px, 50px)';
  backpackContainer.style.width = '500px';
  backpackContainer.style.height = '420px';
});

function handleSlotClick(slot) {
  console.log(`Clicked slot ${slot.getAttribute('data-slot')}`);
}

function dragMoveListener(event) {
  const target = event.target;
  const x = (parseFloat(target.getAttribute('data-x')) || 0) + event.dx;
  const y = (parseFloat(target.getAttribute('data-y')) || 0) + event.dy;

  target.style.transform = `translate(${x}px, ${y}px)`;
  target.setAttribute('data-x', x);
  target.setAttribute('data-y', y);
}

function resizeMoveListener(event) {
  const target = event.target;
  let x = (parseFloat(target.getAttribute('data-x')) || 0);
  let y = (parseFloat(target.getAttribute('data-y')) || 0);

  // Update the element's style
  target.style.width = event.rect.width + 'px';
  target.style.height = event.rect.height + 'px';

  // Translate when resizing from top or left edges
  x += event.deltaRect.left;
  y += event.deltaRect.top;

  target.style.transform = `translate(${x}px, ${y}px)`;

  target.setAttribute('data-x', x);
  target.setAttribute('data-y', y);
}