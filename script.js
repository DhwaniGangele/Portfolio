// Scroll carousel 3 cards at a time
function scrollLeft(containerId){
    const container = document.getElementById(containerId);
    const cardWidth = container.querySelector('.experience-card, .project-card').offsetWidth + 16;
    container.scrollBy({ left: -cardWidth*3, behavior: 'smooth' });
  }
  
  function scrollRight(containerId){
    const container = document.getElementById(containerId);
    const cardWidth = container.querySelector('.experience-card, .project-card').offsetWidth + 16;
    container.scrollBy({ left: cardWidth*3, behavior: 'smooth' });
  }
  
  // Experience modal
  const expModal = document.getElementById('expModal');
  const expDetails = document.getElementById('exp-details');
  
  function openExpModal(id){
    expModal.style.display = 'block';
    const content = document.querySelector(`#experience-carousel .experience-card[onclick*="${id}"]`).innerHTML;
    expDetails.innerHTML = content;
  }
  function closeExpModal(){expModal.style.display='none';}
  
  // Project modal
  const projectModal = document.getElementById('projectModal');
  const projectDetails = document.getElementById('project-details');
  
  function openProjectModal(id){
    projectModal.style.display = 'block';
    const content = document.querySelector(`#projects-carousel .project-card[onclick*="${id}"]`).innerHTML;
    projectDetails.innerHTML = content;
  }
  function closeProjectModal(){projectModal.style.display='none';}
  
  // Close modals when clicked outside
  window.onclick = function(e){
    if(e.target==expModal) expModal.style.display='none';
    if(e.target==projectModal) projectModal.style.display='none';
  }
  