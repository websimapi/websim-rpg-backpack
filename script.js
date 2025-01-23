document.addEventListener('DOMContentLoaded', () => {
  const backpackContainer = document.querySelector('.backpack-container');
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
    edges: {
      top: '.resize-handle-n',
      left: '.resize-handle-w',
      bottom: '.resize-handle-s',
      right: '.resize-handle-e',
    },
    listeners: {
      move: resizeMoveListener
    },
    modifiers: [
      interact.modifiers.restrictSize({
        min: { width: 300, height: 300 }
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

  // Update grid size to maintain aspect ratio
  const backpackGrid = target.querySelector('.backpack-grid');
  const containerWidth = event.rect.width;
  const containerHeight = event.rect.height;
  const aspectRatio = 7/4; // Based on grid layout

  if (containerWidth / containerHeight > aspectRatio) {
    // Height constrained
    const gridHeight = containerHeight * 0.8; // 80% of container height
    const gridWidth = gridHeight * aspectRatio;
    backpackGrid.style.width = `${gridWidth}px`;
    backpackGrid.style.height = `${gridHeight}px`;
  } else {
    // Width constrained
    const gridWidth = containerWidth * 0.8; // 80% of container width
    const gridHeight = gridWidth / aspectRatio;
    backpackGrid.style.width = `${gridWidth}px`;
    backpackGrid.style.height = `${gridHeight}px`;
  }
}