document.addEventListener('DOMContentLoaded', () => {
  const backpackContainer = document.querySelector('.backpack-container');
  const dragHandle = document.querySelector('.drag-handle');
  const backpackGrid = document.querySelector('.backpack-grid');
  const SLOTS = 28;
  const COLUMNS = 7;
  const ROWS = Math.ceil(SLOTS / COLUMNS);

  // Create slots
  for (let i = 0; i < SLOTS; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.setAttribute('data-slot', i);
    
    slot.addEventListener('click', () => {
      handleSlotClick(slot);
    });
    
    backpackGrid.appendChild(slot);
  }

  // Make only the drag handle draggable
  interact(backpackContainer)
    .draggable({
      inertia: true,
      modifiers: [
        interact.modifiers.restrictRect({
          restriction: 'parent',
          endOnly: true
        })
      ],
      listeners: {
        move: dragMoveListener
      },
      // Only allow dragging from the handle
      allowFrom: '.drag-handle'
    });

  // Make the container resizable
  interact(backpackContainer)
    .resizable({
      edges: {
        bottom: '.resize-handle-s',
        right: '.resize-handle-e',
        southeast: '.resize-handle-se'
      },
      listeners: {
        move: resizeMoveListener
      },
      modifiers: [
        interact.modifiers.restrictSize({
          min: { width: 300, height: 300 }
        }),
        // Add restriction to parent
        interact.modifiers.restrictEdges({
          outer: 'parent'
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

  target.style.width = event.rect.width + 'px';
  target.style.height = event.rect.height + 'px';

  x += event.deltaRect.left;
  y += event.deltaRect.top;

  target.style.transform = `translate(${x}px, ${y}px)`;

  target.setAttribute('data-x', x);
  target.setAttribute('data-y', y);
}