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

  // Add resize handles
  const positions = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
  positions.forEach(pos => {
    const handle = document.createElement('div');
    handle.className = `resize-handle ${pos}`;
    backpackContainer.appendChild(handle);
    
    handle.addEventListener('mousedown', initResize);
  });

  let isResizing = false;
  let currentHandle = null;
  let startX, startY, startWidth, startHeight;

  function initResize(e) {
    isResizing = true;
    currentHandle = e.target;
    startX = e.clientX;
    startY = e.clientY;
    startWidth = backpackContainer.offsetWidth;
    startHeight = backpackContainer.offsetHeight;

    document.addEventListener('mousemove', resize);
    document.addEventListener('mouseup', stopResize);
    e.preventDefault();
  }

  function resize(e) {
    if (!isResizing) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    
    let newWidth = startWidth;
    let newHeight = startHeight;

    const handleClass = currentHandle.className;

    if (handleClass.includes('right')) {
      newWidth = startWidth + dx;
    } else if (handleClass.includes('left')) {
      newWidth = startWidth - dx;
    }

    if (handleClass.includes('bottom')) {
      newHeight = startHeight + dy;
    } else if (handleClass.includes('top')) {
      newHeight = startHeight - dy;
    }

    // Apply min/max constraints
    newWidth = Math.max(300, Math.min(window.innerWidth * 0.9, newWidth));
    newHeight = Math.max(300, Math.min(window.innerHeight * 0.9, newHeight));

    backpackContainer.style.width = `${newWidth}px`;
    backpackContainer.style.height = `${newHeight}px`;
  }

  function stopResize() {
    isResizing = false;
    document.removeEventListener('mousemove', resize);
    document.removeEventListener('mouseup', stopResize);
  }
});

function handleSlotClick(slot) {
  // Add your click handling logic here
  console.log(`Clicked slot ${slot.getAttribute('data-slot')}`);
}