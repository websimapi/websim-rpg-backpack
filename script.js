document.addEventListener('DOMContentLoaded', () => {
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
});

function handleSlotClick(slot) {
  // Add your click handling logic here
  console.log(`Clicked slot ${slot.getAttribute('data-slot')}`);
}