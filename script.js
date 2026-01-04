document.addEventListener('DOMContentLoaded', () => {
  const characterSelection = document.getElementById('character-selection');
  const addAllBtn = document.getElementById('add-all-btn');
  const clearAllBtn = document.getElementById('clear-all-btn');
  const generateBtn = document.getElementById('generate-btn');
  const scriptOutput = document.getElementById('script-output');
  const outputContainer = document.getElementById('output-container');
  const loadingSpinner = document.getElementById('loading-spinner');
  const promptInput = document.getElementById('prompt-input');
  const scriptLength = document.getElementById('script-length');
  const mainCharsBtn = document.getElementById('main-chars-btn');
  const bgCharsBtn = document.getElementById('bg-chars-btn');
  const fanmadeCharsBtn = document.getElementById('fanmade-chars-btn');
  const customCharsBtn = document.getElementById('custom-chars-btn');
  const forsakenedToggle = document.getElementById('forsakened-toggle');
  const whatToggle = document.getElementById('what-toggle');
  const wikiToggle = document.getElementById('wiki-toggle');
  const genderswapToggle = document.getElementById('genderswap-toggle');
  const fourthwallToggle = document.getElementById('fourthwall-toggle');
  const forsakenedWarning = document.getElementById('forsakened-warning');
  const warningProceedBtn = document.getElementById('warning-proceed');
  const warningCancelBtn = document.getElementById('warning-cancel');
  const versionIndicator = document.getElementById('version-indicator');
  const changelogModal = document.getElementById('changelog-modal');
  const closeChangelogBtn = document.getElementById('close-changelog');
  const openWikiBtn = document.getElementById('open-wiki-btn');
  const characterWikiModal = document.getElementById('character-wiki-modal');
  const closeWikiBtn = document.getElementById('close-wiki');
  const wikiCharactersContainer = document.getElementById('wiki-characters-container');
  const wikiSearchInput = document.getElementById('wiki-search-input');
  const rulesBtn = document.getElementById('rules-btn');
  const rulesModal = document.getElementById('rules-modal');
  const closeRulesBtn = document.getElementById('close-rules');
  
  // Rules modal functionality
  if (rulesBtn) {
    rulesBtn.addEventListener('click', () => {
      rulesModal.style.display = 'flex';
    });
  }
  
  if (closeRulesBtn) {
    closeRulesBtn.addEventListener('click', () => {
      rulesModal.style.display = 'none';
    });
  }
  
  // Close rules modal if clicked outside the content
  if (rulesModal) {
    rulesModal.addEventListener('click', (e) => {
      if (e.target === rulesModal) {
        rulesModal.style.display = 'none';
      }
    });
  }
  
  // Character skins modal elements
  const characterSkinsModal = document.getElementById('character-skins-modal');
  const closeSkinsBtn = document.getElementById('close-skins');
  const skinsGrid = document.getElementById('skins-grid');
  const skinCharacterInfo = document.getElementById('skin-character-info');
  
  // New elements
  const createCharacterBtn = document.getElementById('create-character-btn');
  const characterCreatorModal = document.getElementById('character-creator-modal');
  const closeCreatorBtn = document.getElementById('close-creator');
  const saveCharacterBtn = document.getElementById('save-character');
  const hasForsakenedForm = document.getElementById('has-forsakened-form');
  const forsakenedForm = document.getElementById('forsakened-form');
  const shareEpisodeBtn = document.getElementById('share-episode-btn');
  const copyEpisodeBtn = document.getElementById('copy-episode-btn');
  const continueEpisodeBtn = document.getElementById('continue-episode-btn');
  const shareEpisodeModal = document.getElementById('share-episode-modal');
  const confirmShareBtn = document.getElementById('confirm-share');
  const cancelShareBtn = document.getElementById('cancel-share');
  const communityTabModal = document.getElementById('community-tab-modal');
  const closeCommunityBtn = document.getElementById('close-community');
  const communityEpisodesContainer = document.getElementById('community-episodes-container');
  const communityEpisodesGrid = document.getElementById('community-episodes-grid');
  const communityFilterInput = document.getElementById('community-filter-input');
  const customCharactersGrid = document.getElementById('custom-characters-grid');
  
  // Tab navigation
  const tabButtons = document.querySelectorAll('.tab-button');
  const tabContents = document.querySelectorAll('.tab-content');
  
  // Characters to hide in Forsakened mode
  const forsakenedHiddenCharacters = [24]; // Guest 666 (Evil)
  
  // Character to only show in Forsakened mode
  const forsakenedOnlyCharacters = [30]; // The Spectre
  
  // New character skins for the latest update
  const newSkins = {
    15: [ // Slasher
      {
        id: "h20delirious",
        name: "H20Delirious",
        description: "A guy in a blue jacket and has a mask similar to slasher's."
      },
      {
        id: "slasher_afton",
        name: "Slasher Afton",
        description: "Slasher wearing the security guard outfit and having an axe instead of a machete, also white glowing right eye."
      }
    ],
    18: [ // 1x1x1x1
      {
        id: "timeless",
        name: "Timeless",
        description: "1x1x1x1 if he was from 2009 and had the infamous smiley face from the april fool's 2012 hacking."
      }
    ],
    1: [ // C00lkidd
      {
        id: "cupcakes",
        name: "Cupcakes",
        description: "C00lkidd becomes a cannibal and throws a birthday party that the cake is made of flesh."
      }
    ]
  };
  
  // Azure's forsakened transformation
  const azureForsakenedTransformation = {
    name: "Azure the Monster",
    description: "A monster with black skin and 4 black tentacles after being stabbed in the back by Two Time for apparently getting a 'second life'."
  };
  
  // Character type categorization
  const characterTypes = {
    main: Array.from({length: 21}, (_, i) => i + 1).concat([31, 32, 34, 35, 36, 37, 38]),
    background: [22, 23, 24, 25, 27, 28, 29, 30], // Gubby moved to background characters
    fanmade: [26, 33]
  };
  
  // Define character types - using imported categorization from characters.js
  let currentDisplayedCharacters = characterTypes.main;
  let isForsakenedMode = false;
  let isWhatMode = false;
  let isWikiMode = false;
  let isGenderswapMode = false;
  let isFourthwallMode = false;
  
  // Track selected characters and their skins
  let selectedCharacters = new Set();
  let selectedSkins = {};
  let currentYourselfCharacter = null; // Track which character is using the "Yourself" skin
  
  // Initialize database connection
  const room = new WebsimSocket();
  let currentUser = null;
  let currentEpisodeContent = '';
  let addedCustomCharacters = new Set(); // Track custom characters added to selection
  
  // Christmas Event System
  let christmasEvent = null;
  let playerEventData = null;
  let christmasSkins = [];
  
  // Subscribe to episode collection for real-time updates
  room.collection('episode').subscribe(episodes => {
    // Only update if on community tab
    if (document.getElementById('community-tab') && document.getElementById('community-tab').classList.contains('active')) {
      loadCommunityEpisodes();
    }
  });
  
  // Subscribe to custom character collection
  room.collection('custom_character').subscribe(characters => {
    // Only update if on characters tab
    if (document.getElementById('characters-tab') && document.getElementById('characters-tab').classList.contains('active')) {
      loadCustomCharacters();
    }
    
    // Update custom characters in selection if that filter is active
    if (customCharsBtn.classList.contains('active')) {
      displayCustomCharacters();
    }
  });
  
  // Subscribe to event data
  room.collection('event').subscribe(events => {
    // Check if Christmas event is active
    if (document.getElementById('community-tab') && document.getElementById('community-tab').classList.contains('active')) {
      loadChristmasEventData();
    }
  });
  
  // Subscribe to player skin data
  room.collection('player_skin').subscribe(playerSkins => {
    // Update shop if active
    if (document.getElementById('community-tab') && document.getElementById('community-tab').classList.contains('active')) {
      loadShopItems();
    }
  });
  
  // First visit warning elements
  const firstVisitWarning = document.getElementById('first-visit-warning');
  const continueToGeneratorBtn = document.getElementById('continue-to-generator');
  const playGameFirstBtn = document.getElementById('play-game-first');
  
  // Episode generation music
  let generationMusic = null;
  let isGenerationMusicPlaying = false;
  
  // Check if it's the user's first visit
  function checkFirstVisit() {
    const hasVisited = localStorage.getItem('hasVisitedForsakenGenerator');
    
    if (!hasVisited) {
      firstVisitWarning.style.display = 'flex';
    }
  }
  
  // First visit warning handlers with 10-second delay
  continueToGeneratorBtn.addEventListener('click', () => {
    localStorage.setItem('hasVisitedForsakenGenerator', 'true');
    firstVisitWarning.style.display = 'none';
  });
  
  // Enable continue button after 10 seconds with fade effect
  setTimeout(() => {
    continueToGeneratorBtn.disabled = false;
    continueToGeneratorBtn.style.opacity = '0.3';
    continueToGeneratorBtn.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
      continueToGeneratorBtn.style.opacity = '1';
    }, 100);
  }, 10000);
  
  playGameFirstBtn.addEventListener('click', () => {
    localStorage.setItem('hasVisitedForsakenGenerator', 'true');
    window.open('https://www.roblox.com/games/18687417158/NOLI-Forsaken', '_blank');
    firstVisitWarning.style.display = 'none';
  });
  
  // Function to start generation music
  function startGenerationMusic() {
    if (generationMusic) {
      generationMusic.pause();
      generationMusic = null;
    }
    
    // Pause any currently playing radio music
    if (currentAudio && isPlaying) {
      currentAudio.pause();
      isPlaying = false;
      radioPlayer.classList.remove('playing');
    }
    
    generationMusic = new Audio('Lobby Time.mp3');
    generationMusic.volume = 0;
    generationMusic.loop = true;
    
    generationMusic.play().then(() => {
      isGenerationMusicPlaying = true;
      // Fade in the music
      let volume = 0;
      const fadeInInterval = setInterval(() => {
        if (volume < 0.3) {
          volume += 0.01;
          generationMusic.volume = Math.min(volume, 0.3);
        } else {
          clearInterval(fadeInInterval);
        }
      }, 50);
    }).catch(error => {
      console.error('Error playing generation music:', error);
    });
  }
  
  // Function to stop generation music
  function stopGenerationMusic() {
    if (generationMusic && isGenerationMusicPlaying) {
      // Fade out the music
      let volume = generationMusic.volume;
      const fadeOutInterval = setInterval(() => {
        if (volume > 0) {
          volume -= 0.02;
          generationMusic.volume = Math.max(volume, 0);
        } else {
          clearInterval(fadeOutInterval);
          generationMusic.pause();
          generationMusic = null;
          isGenerationMusicPlaying = false;
          
          // Resume radio music if it was playing before
          if (autoPlayMode && currentAudio) {
            currentAudio.play().then(() => {
              isPlaying = true;
              radioPlayer.classList.add('playing');
            }).catch(error => {
              console.error('Error resuming radio music:', error);
            });
          }
        }
      }, 50);
    }
  }

  // Announcement banner functionality
  const announcementBanner = document.getElementById('announcement-banner');
  const closeAnnouncementBtn = document.getElementById('close-announcement');
  
  // Second announcement banner functionality
  const announcementBanner2 = document.getElementById('announcement-banner-2');
  const closeAnnouncementBtn2 = document.getElementById('close-announcement-2');
  
  // Third announcement banner functionality
  const announcementBanner3 = document.getElementById('announcement-banner-3');
  const closeAnnouncementBtn3 = document.getElementById('close-announcement-3');
  
  // Check if announcement was previously closed
  if (localStorage.getItem('announcementClosed') !== 'true') {
    announcementBanner.style.display = 'block';
  } else {
    announcementBanner.style.display = 'none';
  }
  
  // Check if second announcement was previously closed
  if (localStorage.getItem('announcement2Closed') !== 'true') {
    announcementBanner2.style.display = 'block';
    // Adjust first banner position if second is showing
    if (announcementBanner.style.display === 'block') {
      announcementBanner.style.top = '120px';
    }
  } else {
    announcementBanner2.style.display = 'none';
  }
  
  // Check if third announcement was previously closed
  if (localStorage.getItem('announcement3Closed') !== 'true') {
    announcementBanner3.style.display = 'block';
    // Adjust other banners positions if third is showing
    if (announcementBanner2.style.display === 'block') {
      announcementBanner2.style.top = '120px';
    }
    if (announcementBanner.style.display === 'block') {
      announcementBanner.style.top = announcementBanner2.style.display === 'block' ? '230px' : '120px';
    }
  } else {
    announcementBanner3.style.display = 'none';
  }
  
  closeAnnouncementBtn.addEventListener('click', () => {
    announcementBanner.style.display = 'none';
    localStorage.setItem('announcementClosed', 'true');
    // Readjust banner positions
    if (announcementBanner2.style.display === 'block') {
      announcementBanner2.style.top = announcementBanner3.style.display === 'block' ? '120px' : '50px';
    }
    if (announcementBanner3.style.display === 'block') {
      announcementBanner3.style.top = '50px';
    }
  });
  
  closeAnnouncementBtn2.addEventListener('click', () => {
    announcementBanner2.style.display = 'none';
    localStorage.setItem('announcement2Closed', 'true');
    // Readjust banner positions
    if (announcementBanner.style.display === 'block') {
      announcementBanner.style.top = announcementBanner3.style.display === 'block' ? '120px' : '50px';
    }
    if (announcementBanner3.style.display === 'block') {
      announcementBanner3.style.top = '50px';
    }
  });
  
  closeAnnouncementBtn3.addEventListener('click', () => {
    announcementBanner3.style.display = 'none';
    localStorage.setItem('announcement3Closed', 'true');
    // Readjust banner positions
    if (announcementBanner2.style.display === 'block') {
      announcementBanner2.style.top = '50px';
    }
    if (announcementBanner.style.display === 'block') {
      announcementBanner.style.top = announcementBanner2.style.display === 'block' ? '120px' : '50px';
    }
  });
  
  // Get current user
  async function getCurrentUser() {
    try {
      currentUser = await window.websim.getCurrentUser();
      console.log('Current user:', currentUser.username);
    } catch (error) {
      console.error('Error getting current user:', error);
    }
  }
  
  getCurrentUser();
  
  // Tab switching
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons and contents
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      // Add active class to clicked button and corresponding content
      button.classList.add('active');
      const tabId = `${button.dataset.tab}-tab`;
      
      // Special handling for memorial tab and visit-wiki tab
      if (button.dataset.tab === 'memorial') {
        document.getElementById('memorial-tab').classList.add('active');
      } else if (button.dataset.tab === 'visit-wiki') {
        // Handle visit wiki tab
        document.getElementById('visit-wiki-tab').classList.add('active');
      } else {
        document.getElementById(tabId).classList.add('active');
      }
      
      // Load content based on tab
      if (button.dataset.tab === 'community') {
        loadCommunityEpisodes();
      } else if (button.dataset.tab === 'characters') {
        loadCustomCharacters();
      } else if (button.dataset.tab === 'community-chars') {
        loadCommunityCharacters();
      }
      
      if (button.dataset.tab !== 'visit-wiki' && button.dataset.tab !== 'memorial') {
        document.getElementById(tabId).classList.add('active');
      }
    });
  });
  
  // Visit wiki button functionality
  const visitWikiBtn = document.getElementById('visit-wiki-btn');
  if (visitWikiBtn) {
    visitWikiBtn.addEventListener('click', () => {
      window.open('https://forsaken2024.fandom.com/wiki/FORSAKEN', '_blank');
    });
  }
  
  // Character creator toggle for forsakened form
  hasForsakenedForm.addEventListener('change', () => {
    if (hasForsakenedForm.checked) {
      forsakenedForm.style.display = 'block';
    } else {
      forsakenedForm.style.display = 'none';
    }
  });
  
  // Create character button
  if (createCharacterBtn) {
    createCharacterBtn.addEventListener('click', () => {
      openCharacterCreator();
    });
  }
  
  // Create New Character button from Character Creator tab
  const createNewCharacterBtn = document.getElementById('create-new-character-btn');
  if (createNewCharacterBtn) {
    createNewCharacterBtn.addEventListener('click', () => {
      openCharacterCreator();
    });
  }
  
  // Open character creator modal
  function openCharacterCreator(existingCharacter = null) {
    // Reset form
    document.getElementById('character-name').value = '';
    document.getElementById('character-description').value = '';
    document.getElementById('character-category').value = 'main';
    document.getElementById('character-image').value = '';
    document.getElementById('image-preview').style.display = 'none';
    hasForsakenedForm.checked = false;
    forsakenedForm.style.display = 'none';
    document.getElementById('forsakened-name').value = '';
    document.getElementById('forsakened-description').value = '';
    
    // If editing existing character, fill in values
    if (existingCharacter) {
      document.getElementById('character-name').value = existingCharacter.name;
      document.getElementById('character-description').value = existingCharacter.description;
      document.getElementById('character-category').value = existingCharacter.category;
      
      if (existingCharacter.imageUrl) {
        document.getElementById('preview-img').src = existingCharacter.imageUrl;
        document.getElementById('image-preview').style.display = 'block';
      }
      
      if (existingCharacter.hasForsakenedForm) {
        hasForsakenedForm.checked = true;
        forsakenedForm.style.display = 'block';
        document.getElementById('forsakened-name').value = existingCharacter.forsakenedName;
        document.getElementById('forsakened-description').value = existingCharacter.forsakenedDescription;
      }
    }
    
    characterCreatorModal.style.display = 'flex';
  }
  
  // Close character creator
  closeCreatorBtn.addEventListener('click', () => {
    characterCreatorModal.style.display = 'none';
  });
  
  // Save character
  saveCharacterBtn.addEventListener('click', async () => {
    const name = document.getElementById('character-name').value.trim();
    const description = document.getElementById('character-description').value.trim();
    const category = document.getElementById('character-category').value;
    const hasForsakened = hasForsakenedForm.checked;
    const imageFile = document.getElementById('character-image').files[0];
    
    if (!name || !description) {
      alert('Please provide both a name and description for your character.');
      return;
    }
    
    try {
      const characterData = {
        name,
        description,
        category,
        hasForsakenedForm: hasForsakened,
      };
      
      // Upload image if provided
      if (imageFile) {
        try {
          const imageUrl = await websim.upload(imageFile);
          characterData.imageUrl = imageUrl;
        } catch (error) {
          console.error('Error uploading image:', error);
          alert('Error uploading image. Character will be saved without image.');
        }
      }
      
      if (hasForsakened) {
        const forsakenedName = document.getElementById('forsakened-name').value.trim();
        const forsakenedDescription = document.getElementById('forsakened-description').value.trim();
        
        if (!forsakenedName || !forsakenedDescription) {
          alert('Please provide both a name and description for the forsakened form.');
          return;
        }
        
        characterData.forsakenedName = forsakenedName;
        characterData.forsakenedDescription = forsakenedDescription;
      }
      
      // Using WebsimSocket 2.1 API
      await room.collection('custom_character').upsert(characterData);
      
      characterCreatorModal.style.display = 'none';
      
      // Force refresh character selection
      if (customCharsBtn.classList.contains('active')) {
        displayCustomCharacters();
      }
      
      // Load characters in custom characters tab
      loadCustomCharacters();
      
      // Show the custom characters button if it was hidden
      customCharsBtn.style.display = 'block';
      
      // Alert user
      alert('Character created successfully! Your new character has been added to the Custom Characters selection.');
      
    } catch (error) {
      console.error('Error saving character:', error);
      alert('Error saving character. Please try again.');
    }
  });
  
  // Continue episode button
  continueEpisodeBtn.addEventListener('click', async () => {
    if (!currentEpisodeContent) {
      alert('Please generate an episode first before continuing.');
      return;
    }
    
    // Show loading spinner
    loadingSpinner.style.display = 'flex';
    
    // Start generation music
    startGenerationMusic();
    
    try {
      // Extract text content from HTML
      const tempElement = document.createElement('div');
      tempElement.innerHTML = currentEpisodeContent;
      const textContent = tempElement.textContent;
      
      // Build AI prompt for continuation
      let aiPrompt = `Continue this Roblox Forsaken episode script. Read the existing storyline and characters, then write a natural continuation that follows the same tone and style:\n\n`;
      aiPrompt += `EXISTING EPISODE:\n${textContent}\n\n`;
      aiPrompt += `Write a continuation that follows naturally from where the episode left off. Keep the same characters, tone, and writing style. Format as a script with character names in ALL CAPS followed by a colon.`;
      
      // Call the AI to generate the continuation
      const completion = await websim.chat.completions.create({
        messages: [
          {
            role: "system",
            content: "You are a creative script writer for the Roblox Forsaken series. You continue existing episode scripts by maintaining the same tone, characters, and storyline while adding new content that flows naturally."
          },
          {
            role: "user",
            content: aiPrompt
          }
        ]
      });
      
      // Get the generated continuation
      let continuation = completion.content;
      
      // Format the continuation with HTML
      continuation = continuation.replace(/\n\n/g, '</p>\n\n<p>');
      continuation = continuation.replace(/\n/g, '<br>');
      continuation = `<p>${continuation}</p>`;
      
      // Add continuation to existing script
      const continuationSeparator = '<p><strong>--- CONTINUATION ---</strong></p>';
      currentEpisodeContent += continuationSeparator + continuation;
      scriptOutput.innerHTML = currentEpisodeContent;
      
    } catch (error) {
      console.error("Error continuing episode:", error);
      alert('Sorry, there was an error continuing your episode. Please try again!');
    } finally {
      loadingSpinner.style.display = 'none';
      // Stop generation music when done
      stopGenerationMusic();
    }
  });
  
  // Share episode button
  shareEpisodeBtn.addEventListener('click', () => {
    if (!currentEpisodeContent) {
      alert('Please generate an episode first before sharing.');
      return;
    }
    
    // Reset the input fields
    document.getElementById('episode-title').value = '';
    document.getElementById('episode-tags').value = '';
    
    shareEpisodeModal.style.display = 'flex';
  });
  
  // Cancel share button
  cancelShareBtn.addEventListener('click', () => {
    shareEpisodeModal.style.display = 'none';
  });
  
  // Confirm share button
  confirmShareBtn.addEventListener('click', async () => {
    const title = document.getElementById('episode-title').value.trim();
    const tagsInput = document.getElementById('episode-tags').value.trim();
    
    if (!title) {
      alert('Please provide a title for your episode.');
      return;
    }
    
    try {
      const tagsArray = tagsInput ? tagsInput.split(',').map(tag => tag.trim()) : [];
      const promptText = promptInput.value.trim() || promptInput.placeholder;
      
      // First, delete all existing episodes
      const episodes = room.collection('episode').getList();
      for (const episode of episodes) {
        try {
          await room.collection('episode').delete(episode.id);
        } catch (err) {
          console.error('Error deleting episode:', err);
          // Continue with other deletions even if one fails
        }
      }
      
      // Then create the new episode
      await room.collection('episode').create({
        title,
        prompt: promptText,
        content: currentEpisodeContent,
        tags: tagsArray,
        likes: 0,
        views: 0,
        isForsakened: isForsakenedMode
      });
      
      shareEpisodeModal.style.display = 'none';
      alert('Episode shared successfully! You can see it in the Community tab.');
      
    } catch (error) {
      console.error('Error sharing episode:', error);
      alert('Error sharing episode. Please try again.');
    }
  });
  
  // Copy episode to clipboard
  copyEpisodeBtn.addEventListener('click', () => {
    if (!currentEpisodeContent) {
      alert('Please generate an episode first before copying.');
      return;
    }
    
    // Create a temporary element to hold the HTML content
    const tempElement = document.createElement('div');
    tempElement.innerHTML = currentEpisodeContent;
    
    // Extract text content (removes HTML tags)
    const textContent = tempElement.textContent;
    
    // Use the Clipboard API to copy text
    navigator.clipboard.writeText(textContent)
      .then(() => {
        alert('Episode copied to clipboard!');
      })
      .catch(err => {
        console.error('Error copying to clipboard:', err);
        alert('Failed to copy episode. Please try again.');
      });
  });
  
  // Load community episodes
  async function loadCommunityEpisodes(sortBy = 'recent', searchTerm = '') {
    communityEpisodesGrid.innerHTML = `
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>Loading community episodes...</p>
      </div>
    `;
    
    try {
      // Get episodes and create a local copy of the array for sorting
      const episodes = await room.collection('episode').getList();
      let episodesList = [...episodes];
      
      // Sort episodes based on criteria
      if (sortBy === 'recent') {
        // Episodes are already sorted by newest first in the database
      } else if (sortBy === 'popular') {
        episodesList = episodesList.sort((a, b) => (b.likes || 0) - (a.likes || 0));
      }
      
      // Filter by search term if provided
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        episodesList = episodesList.filter(ep => 
          ep.title.toLowerCase().includes(term) || 
          (ep.prompt && ep.prompt.toLowerCase().includes(term)) ||
          (ep.tags && ep.tags.some(tag => tag.toLowerCase().includes(term)))
        );
      }
      
      communityEpisodesGrid.innerHTML = '';
      
      if (episodesList.length === 0) {
        communityEpisodesGrid.innerHTML = `
          <div class="no-episodes">
            <p>No episodes found. Be the first to share an episode!</p>
          </div>
        `;
        return;
      }
      
      episodesList.forEach(episode => {
        // Create preview text (first 150 characters)
        const previewText = episode.content
          .replace(/<[^>]*>/g, '') // Remove HTML tags
          .slice(0, 150) + '...';
        
        const episodeCard = document.createElement('div');
        episodeCard.className = 'episode-card';
        if (episode.isForsakened) {
          episodeCard.classList.add('forsakened');
        }
        
        const tagsHTML = episode.tags && episode.tags.length > 0
          ? episode.tags.map(tag => `<span class="episode-tag">${tag}</span>`).join('')
          : '';
        
        episodeCard.innerHTML = `
          <div class="episode-title">${episode.title}</div>
          <div class="episode-info">
            <div class="episode-author">
              <img src="https://images.websim.com/avatar/${episode.username}" class="author-avatar" alt="${episode.username}">
              <span>${episode.username}</span>
            </div>
            <div class="episode-date">${new Date(episode.created_at).toLocaleDateString()}</div>
          </div>
          <div class="episode-preview">${previewText}</div>
          <div class="episode-tags">${tagsHTML}</div>
          <button class="view-episode-btn" data-id="${episode.id}">View Full Episode</button>
          <div class="episode-stats">
            <div class="stats-item">
              <span>👁️</span>
              <span>${episode.views || 0}</span>
            </div>
            <div class="stats-item">
              <span>❤️</span>
              <span>${episode.likes || 0}</span>
            </div>
          </div>
        `;
        
        // View episode button
        const viewBtn = episodeCard.querySelector('.view-episode-btn');
        viewBtn.addEventListener('click', () => {
          viewEpisode(episode);
        });
        
        communityEpisodesGrid.appendChild(episodeCard);
      });
      
      return episodesList; // Return episodes for chaining
      
    } catch (error) {
      console.error('Error loading community episodes:', error);
      communityEpisodesGrid.innerHTML = `
        <div class="error-message">
          <p>Error loading episodes. Please try again later.</p>
        </div>
      `;
    }
  }
  
  // Community tabs functionality
  function initCommunityTabs() {
    const communityTabButtons = document.querySelectorAll('.community-tab-btn');
    const communityTabContents = document.querySelectorAll('.community-tab-content');
    
    communityTabButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        communityTabButtons.forEach(btn => btn.classList.remove('active'));
        communityTabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Show corresponding content
        const tabName = button.dataset.tab;
        const contentId = `${tabName}-content`;
        const contentElement = document.getElementById(contentId);
        
        if (contentElement) {
          contentElement.classList.add('active');
          
          // Load content if needed
          if (tabName === 'shop') {
            loadShopItems();
            loadChristmasEventData();
          }
        }
      });
    });
  }
  
  // Load Christmas event data
  async function loadChristmasEventData() {
    try {
      // Get current user
      const currentUser = await window.websim.getCurrentUser();
      
      // Check if Christmas event exists
      const events = await room.collection('event').getList();
      const christmasEvent = events.find(event => event.name === "The C00lest Christmas and N3w Y34r");
      
      if (christmasEvent) {
        // Check if event is still active
        const now = new Date();
        const endDate = new Date(christmasEvent.endDate);
        
        if (now < endDate) {
          // Get player event data
          const playerEventData = await room.collection('event').filter({ 
            name: "The C00lest Christmas and N3w Y34r" 
          }).getList();
          
          // Update UI
          const timerElement = document.getElementById('event-timer');
          const creditsElement = document.getElementById('player-credits');
          
          if (timerElement) {
            const timeLeft = endDate - now;
            const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            
            timerElement.textContent = `Event ends in: ${days}d ${hours}h ${minutes}m`;
          }
          
          if (creditsElement) {
            // Get player credits from event data or default to 0
            const playerCredits = playerEventData.find(p => p.username === currentUser.username)?.credits || 0;
            creditsElement.textContent = playerCredits;
          }
          
          // Store Christmas event data globally
          window.christmasEvent = christmasEvent;
        }
      }
    } catch (error) {
      console.error('Error loading Christmas event data:', error);
    }
  }
  
  // Load shop items
  async function loadShopItems() {
    const shopItemsContainer = document.getElementById('shop-items');
    
    if (!shopItemsContainer) return;
    
    shopItemsContainer.innerHTML = `
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>Loading shop items...</p>
      </div>
    `;
    
    try {
      // Get current user
      const currentUser = await window.websim.getCurrentUser();
      
      // Get Christmas event skins
      const eventSkins = await room.collection('event_skin').getList();
      let christmasSkins = eventSkins.filter(skin => skin.isLimited && skin.price > 0);
      
      // Add SNOBIT skin if not in database
      const snobitExists = christmasSkins.some(skin => skin.name === "SNOBIT");
      if (!snobitExists) {
        christmasSkins.push({
          id: 'snobit-chance',
          name: "SNOBIT",
          description: "Chance wearing Santa items - a festive version of the gambler",
          price: 200,
          isLimited: true,
          characterId: 12 // Chance's character ID
        });
      }
      
      // Add Parallax skin if not in database
      const parallaxExists = christmasSkins.some(skin => skin.name === "Parallax");
      if (!parallaxExists) {
        christmasSkins.push({
          id: 'parallax-builderman',
          name: "Parallax",
          description: "Builderman wearing a cardboard snowman suit with a New Year's hat",
          price: 50,
          isLimited: true,
          characterId: 9 // Builderman's character ID
        });
      }
      
      // Get player's purchased skins
      const playerSkins = await room.collection('player_skin').filter({ id: currentUser.id }).getList();
      const purchasedSkinIds = playerSkins.filter(ps => ps.isPurchased).map(ps => ps.skinId);
      
      shopItemsContainer.innerHTML = '';
      
      if (christmasSkins.length === 0) {
        shopItemsContainer.innerHTML = `
          <div class="no-shop-items">
            <p>No special items available right now.</p>
            <p>Check back during events!</p>
          </div>
        `;
        return;
      }
      
      // Create shop items
      christmasSkins.forEach(skin => {
        const shopItem = document.createElement('div');
        shopItem.className = 'shop-item';
        
        const isPurchased = purchasedSkinIds.includes(skin.id);
        
        shopItem.innerHTML = `
          <div class="shop-item-name">${skin.name}</div>
          <div class="shop-item-description">${skin.description}</div>
          <div class="shop-item-price">
            <span class="price-tag">${skin.price} Credits</span>
            <span class="limited-indicator">Limited Time</span>
          </div>
          <button class="purchase-btn ${isPurchased ? 'purchased' : ''}" 
                  data-skin-id="${skin.id}" 
                  ${isPurchased ? 'disabled' : ''}>
            ${isPurchased ? 'Purchased ✓' : 'Purchase'}
          </button>
        `;
        
        // Add purchase button event listener
        const purchaseBtn = shopItem.querySelector('.purchase-btn');
        purchaseBtn.addEventListener('click', () => {
          purchaseSkin(skin.id, skin.price);
        });
        
        shopItemsContainer.appendChild(shopItem);
      });
      
    } catch (error) {
      console.error('Error loading shop items:', error);
      shopItemsContainer.innerHTML = `
        <div class="error-message">
          <p>Error loading shop items. Please try again later.</p>
        </div>
      `;
    }
  }
  
  // Purchase skin function
  async function purchaseSkin(skinId, price) {
    try {
      const currentUser = await window.websim.getCurrentUser();
      
      // Get player event data
      const playerEventData = await room.collection('event').filter({ 
        name: "The C00lest Christmas and N3w Y34r",
        username: currentUser.username 
      }).getList();
      
      const playerCredits = playerEventData[0]?.credits || 0;
      
      // Get user's real Websim credits
      const realCredits = await window.websim.getCredits();
      
      if (realCredits < price) {
        alert(`You need ${price} credits to purchase this skin. You currently have ${realCredits} credits.`);
        return;
      }
      
      // Confirm purchase
      const confirmed = confirm(`Purchase this skin for ${price} credits?`);
      if (!confirmed) return;
      
      // Deduct real credits
      await window.websim.deductCredits(price);
      
      // Update event credits (for display purposes)
      const newCredits = playerCredits - price;
      if (playerEventData[0]) {
        await room.collection('event').update(playerEventData[0].id, {
          credits: newCredits
        });
      }
      
      // Add skin to player
      await room.collection('player_skin').upsert({
        id: `${currentUser.id}-${skinId}`,
        skinId: skinId,
        isPurchased: true
      });
      
      // Update UI
      const creditsElement = document.getElementById('player-credits');
      if (creditsElement) {
        creditsElement.textContent = newCredits;
      }
      
      // Reload shop items
      loadShopItems();
      
      alert('Skin purchased successfully!');
      
    } catch (error) {
      console.error('Error purchasing skin:', error);
      alert('Error purchasing skin. Please try again.');
    }
  }
  
  // Initialize community tabs
  initCommunityTabs();
  
  // View a specific episode
  async function viewEpisode(episode) {
    try {
      // Increment view count
      await room.collection('episode').update(episode.id, {
        views: (episode.views || 0) + 1
      });
      
      // Switch to generator tab
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      const generatorBtn = document.querySelector('[data-tab="generator"]');
      generatorBtn.classList.add('active');
      document.getElementById('generator-tab').classList.add('active');
      
      // Display the episode
      outputContainer.classList.add('active');
      scriptOutput.innerHTML = episode.content;
      currentEpisodeContent = episode.content;
      
      // Set prompt text
      promptInput.value = episode.prompt;
      
      // Scroll to output
      outputContainer.scrollIntoView({ behavior: 'smooth' });
      
    } catch (error) {
      console.error('Error viewing episode:', error);
      alert('Error loading episode. Please try again.');
    }
  }
  
  // Like an episode
  async function likeEpisode(episodeId) {
    try {
      const episode = room.collection('episode').getList().find(ep => ep.id === episodeId);
      
      if (!episode) {
        console.error('Episode not found');
        return;
      }
      
      await room.collection('episode').update(episodeId, {
        likes: (episode.likes || 0) + 1
      });
      
      // Refresh community episodes
      loadCommunityEpisodes();
      
    } catch (error) {
      console.error('Error liking episode:', error);
    }
  }
  
  // Load custom characters
  async function loadCustomCharacters() {
    const customCharactersGrid = document.getElementById('custom-characters-grid');
    
    if (!customCharactersGrid) return;
    
    customCharactersGrid.innerHTML = `
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>Loading your custom characters...</p>
      </div>
    `;
    
    try {
      // Get custom characters from database - only get the current user's characters
      const currentUser = await window.websim.getCurrentUser();
      const customChars = await room.collection('custom_character').filter({ username: currentUser.username }).getList();
      
      customCharactersGrid.innerHTML = '';
      
      if (!customChars || customChars.length === 0) {
        customCharactersGrid.innerHTML = `
          <div class="no-custom-characters">
            <p>You haven't created any custom characters yet.</p>
            <button id="no-chars-create-btn" class="create-btn">Create Your First Character</button>
          </div>
        `;
        
        document.getElementById('no-chars-create-btn').addEventListener('click', () => {
          openCharacterCreator();
        });
        
        return;
      }
      
      customChars.forEach(character => {
        const characterCard = document.createElement('div');
        characterCard.className = 'custom-character-card';
        characterCard.dataset.id = character.id;
        
        // Get category display name
        let categoryName = 'Unknown';
        let categoryClass = '';
        
        if (character.category === 'main') {
          categoryName = 'Main Character';
          categoryClass = 'main';
        } else if (character.category === 'background') {
          categoryName = 'Background Character';
          categoryClass = 'background';
        } else if (character.category === 'fanmade') {
          categoryName = 'Fanmade Character';
          categoryClass = 'fanmade';
        }
        
        let cardContent = `
          <div class="custom-character-name">${character.name}</div>
          <div class="custom-character-description">${character.description}</div>
          <div class="custom-character-category ${categoryClass}">${categoryName}</div>
        `;
        
        // Add forsakened form if applicable
        if (character.hasForsakenedForm) {
          cardContent += `
            <div class="custom-character-forsakened">
              <div class="custom-character-forsakened-title">Forsakened Form: ${character.forsakenedName}</div>
              <div class="custom-character-forsakened-description">${character.forsakenedDescription}</div>
            </div>
          `;
        }
        
        cardContent += `
          <div class="custom-character-actions">
            <button class="edit-character-btn" data-id="${character.id}">Edit Character</button>
            <button class="delete-character-btn" data-id="${character.id}">Delete Character</button>
          </div>
        `;
        
        characterCard.innerHTML = cardContent;
        
        // Add event listeners for edit and delete buttons
        const editBtn = characterCard.querySelector('.edit-character-btn');
        editBtn.addEventListener('click', () => {
          openCharacterCreator(character);
        });
        
        const deleteBtn = characterCard.querySelector('.delete-character-btn');
        deleteBtn.addEventListener('click', async () => {
          if (confirm(`Are you sure you want to delete ${character.name}?`)) {
            try {
              await room.collection('custom_character').delete(character.id);
              
              // Remove from selected characters if it was selected
              selectedCharacters.delete(`custom_${character.id}`);
              
              // Refresh the custom characters display
              loadCustomCharacters();
              
              // If custom chars tab is active, refresh the selection display too
              if (customCharsBtn.classList.contains('active')) {
                displayCustomCharacters();
              }
              
              alert(`Character ${character.name} has been deleted.`);
            } catch (error) {
              console.error('Error deleting character:', error);
              alert('Error deleting character. Please try again.');
            }
          }
        });
        
        customCharactersGrid.appendChild(characterCard);
      });
      
      return customChars; // Return characters for chaining
      
    } catch (error) {
      console.error('Error loading custom characters:', error);
      customCharactersGrid.innerHTML = `
        <div class="error-message">
          <p>Error loading custom characters. Please try again later.</p>
        </div>
      `;
    }
  }
  
  // Add this new function to load custom characters to the fanmade tab
  async function loadCustomCharactersToFanmade() {
    try {
      // Get custom characters from database
      const customChars = await room.collection('custom_character').getList();
      
      if (customChars && customChars.length > 0) {
        // Display both built-in fanmade characters
        displayCharacters(characterTypes.fanmade);
        
        // Then display only the user's own custom characters to the same display
        const currentUser = await window.websim.getCurrentUser();
        const userCustomChars = customChars.filter(char => char.username === currentUser.username);
        
        if (userCustomChars.length > 0) {
          userCustomChars.forEach(character => {
            const characterCard = document.createElement('div');
            characterCard.className = 'character-card';
            characterCard.dataset.id = `custom_${character.id}`;
            
            if (isForsakenedMode && character.hasForsakenedForm) {
              characterCard.classList.add('forsakened');
            }
            
            if (selectedCharacters.has(`custom_${character.id}`)) {
              characterCard.classList.add('selected');
            }
            
            // Apply forsakened transformation if applicable
            let displayName = character.name;
            let displayDescription = character.description;
            
            if (isForsakenedMode && character.hasForsakenedForm) {
              displayName = character.forsakenedName;
              displayDescription = character.forsakenedDescription;
            }
            
            characterCard.innerHTML = `
              <div class="character-name">${displayName} (by ${character.username})</div>
              <div class="character-description">${displayDescription}</div>
            `;
            
            characterCard.addEventListener('click', () => {
              characterCard.classList.toggle('selected');
              
              if (characterCard.classList.contains('selected')) {
                selectedCharacters.add(`custom_${character.id}`);
                
                // ALLGODFATHER takes over when selected
                if (character.id === 36) {
                  document.querySelectorAll('.character-card').forEach(card => {
                    const cardName = card.querySelector('.character-name');
                    const cardDesc = card.querySelector('.character-description');
                    const cardImg = card.querySelector('.character-image');
                    
                    if (cardName) cardName.textContent = "ALL HAIL ALLGODFATHER";
                    if (cardDesc) cardDesc.textContent = "ALL HAIL ALLGODFATHER";
                    if (cardImg) cardImg.src = "shucks.png";
                    
                    // Make all cards selected and prevent deselection
                    card.classList.add('selected');
                    card.style.pointerEvents = 'none';
                  });
                  
                  // Change header text
                  document.querySelector('h2').textContent = "ALL HAIL ALLGODFATHER";
                  
                  // Change prompt placeholder
                  promptInput.placeholder = "ALL HAIL ALLGODFATHER";
                  
                  // Disable other controls
                  addAllBtn.disabled = true;
                  clearAllBtn.disabled = true;
                  generateBtn.textContent = "GENERATE FOR ALLGODFATHER";
                }
              } else {
                selectedCharacters.delete(`custom_${character.id}`);
              }
            });
            
            characterSelection.appendChild(characterCard);
          });
        }
      }
    } catch (error) {
      console.error('Error loading custom characters to fanmade tab:', error);
    }
  }
  
  // Load community characters
  async function loadCommunityCharacters() {
    const communityCharactersGrid = document.getElementById('community-characters-grid');
    
    if (!communityCharactersGrid) return;
    
    communityCharactersGrid.innerHTML = `
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>Loading community characters...</p>
      </div>
    `;
    
    try {
      // Get custom characters from database (all users)
      const customChars = await room.collection('custom_character').getList();
      
      communityCharactersGrid.innerHTML = '';
      
      if (!customChars || customChars.length === 0) {
        communityCharactersGrid.innerHTML = `
          <div class="no-community-characters">
            <p>No community characters found yet. Create your own character to be the first!</p>
          </div>
        `;
        return;
      }
      
      // Get current user to filter out own characters
      const currentUser = await window.websim.getCurrentUser();
      
      // Filter out user's own characters
      const communityChars = customChars.filter(char => char.username !== currentUser.username);
      
      if (communityChars.length === 0) {
        communityCharactersGrid.innerHTML = `
          <div class="no-community-characters">
            <p>No community characters from other users found yet.</p>
          </div>
        `;
        return;
      }
      
      // Store all community characters for search functionality
      window.allCommunityCharacters = communityChars;
      
      renderCommunityCharacters(communityChars);
      
      return communityChars; // Return characters for chaining
      
    } catch (error) {
      console.error('Error loading community characters:', error);
      communityCharactersGrid.innerHTML = `
        <div class="error-message">
          <p>Error loading community characters. Please try again later.</p>
        </div>
      `;
    }
  }
  
  // Function to render community characters
  function renderCommunityCharacters(communityChars) {
    const communityCharactersGrid = document.getElementById('community-characters-grid');
    communityCharactersGrid.innerHTML = '';
    
    communityChars.forEach(character => {
      const characterCard = document.createElement('div');
      characterCard.className = 'community-character-card';
      characterCard.dataset.id = character.id;
      
      // Get category display name
      let categoryName = 'Unknown';
      let categoryClass = '';
      
      if (character.category === 'main') {
        categoryName = 'Main Character';
        categoryClass = 'main';
      } else if (character.category === 'background') {
        categoryName = 'Background Character';
        categoryClass = 'background';
      } else if (character.category === 'fanmade') {
        categoryName = 'Fanmade Character';
        categoryClass = 'fanmade';
      }
      
      let cardContent = `
        <div class="community-character-name">${character.name}</div>
        <div class="community-character-description">${character.description}</div>
        <div class="character-creator">By: ${character.username}</div>
        <div class="custom-character-category ${categoryClass}">${categoryName}</div>
      `;
      
      // Add image if available
      if (character.imageUrl) {
        cardContent = `
          <img src="${character.imageUrl}" alt="${character.name}" class="character-image">
          ${cardContent}
        `;
      }
      
      // Add forsakened form if applicable
      if (character.hasForsakenedForm) {
        cardContent += `
          <div class="custom-character-forsakened">
            <div class="custom-character-forsakened-title">Forsakened Form: ${character.forsakenedName}</div>
            <div class="custom-character-forsakened-description">${character.forsakenedDescription}</div>
          </div>
        `;
      }
      
      characterCard.innerHTML = cardContent;
      
      // Add add/remove button
      const actionBtn = document.createElement('button');
      actionBtn.className = 'community-character-action';
      
      if (addedCustomCharacters.has(character.id)) {
        actionBtn.classList.add('remove-character-btn');
        actionBtn.innerHTML = 'Remove';
        actionBtn.title = 'Remove from selection';
      } else {
        actionBtn.classList.add('add-character-btn');
        actionBtn.innerHTML = 'Add';
        actionBtn.title = 'Add to selection';
      }
      
      actionBtn.addEventListener('click', () => {
        if (addedCustomCharacters.has(character.id)) {
          addedCustomCharacters.delete(character.id);
          actionBtn.classList.remove('remove-character-btn');
          actionBtn.classList.add('add-character-btn');
          actionBtn.innerHTML = 'Add';
          actionBtn.title = 'Add to selection';
        } else {
          addedCustomCharacters.add(character.id);
          actionBtn.classList.remove('add-character-btn');
          actionBtn.classList.add('remove-character-btn');
          actionBtn.innerHTML = 'Remove';
          actionBtn.title = 'Remove from selection';
        }
      });
      
      characterCard.appendChild(actionBtn);
      communityCharactersGrid.appendChild(characterCard);
    });
  }
  
  // Function to search community characters
  function searchCommunityCharacters(searchTerm) {
    if (!window.allCommunityCharacters) return;
    
    const communityCharactersGrid = document.getElementById('community-characters-grid');
    
    if (!searchTerm.trim()) {
      renderCommunityCharacters(window.allCommunityCharacters);
      return;
    }
    
    const filteredChars = window.allCommunityCharacters.filter(character => {
      const nameMatch = character.name.toLowerCase().startsWith(searchTerm.toLowerCase());
      const descMatch = character.description.toLowerCase().includes(searchTerm.toLowerCase());
      const usernameMatch = character.username.toLowerCase().includes(searchTerm.toLowerCase());
      
      return nameMatch || descMatch || usernameMatch;
    });
    
    if (filteredChars.length === 0) {
      communityCharactersGrid.innerHTML = `
        <div class="no-community-characters">
          <p>No characters found matching "${searchTerm}".</p>
        </div>
      `;
      return;
    }
    
    renderCommunityCharacters(filteredChars);
  }
  
  // Function to display characters based on filter
  function displayCharacters(charIds) {
    characterSelection.innerHTML = '';
    currentDisplayedCharacters = charIds;
    
    // Add ALLGODFATHER with 1/1000 chance in main character tab
    const showAllGodfather = charIds === characterTypes.main && Math.random() < 0.001;
    
    // Populate character selection
    characters.forEach(character => {
      // Skip hidden characters in Forsakened mode
      if (isForsakenedMode && forsakenedHiddenCharacters.includes(character.id)) {
        return;
      }
      
      // Skip characters that only appear in Forsakened mode when it's off
      if (!isForsakenedMode && forsakenedOnlyCharacters.includes(character.id)) {
        return;
      }
      
      // Skip ALLGODFATHER unless the random chance hits
      if (character.id === 36 && !showAllGodfather) {
        return;
      }
      
      if (charIds.includes(character.id)) {
        const characterCard = document.createElement('div');
        characterCard.className = 'character-card';
        if (isForsakenedMode) {
          characterCard.classList.add('forsakened');
        }
        characterCard.dataset.id = character.id;
        
        if (selectedCharacters.has(character.id)) {
          characterCard.classList.add('selected');
        }
        
        if (selectedSkins[character.id]) {
          characterCard.classList.add('has-skin');
        }
        
        // Apply forsakened transformation if applicable
        let displayName = character.name;
        let displayDescription = character.description;
        
        if (isForsakenedMode && forsakenedCharacterTransformations[character.id]) {
          const transformation = forsakenedCharacterTransformations[character.id];
          displayName = transformation.name;
          displayDescription = transformation.description;
        }
        
        // Special Azure transformation in forsakened mode
        if (isForsakenedMode && character.id === 6) {
          displayName = "Azure the Monster";
          displayDescription = "A monster with black skin and 4 black tentacles after being stabbed in the back by Two Time for apparently getting a 'second life'.";
        }
        
        // Apply skin modification to the name if applicable
        if (selectedSkins[character.id]) {
          const skin = characterSkins[character.id]?.find(s => s.id === selectedSkins[character.id]);
          if (skin) {
            if (skin.id === 'yourself') {
              displayName = currentUser ? currentUser.username : character.name;
            } else if (skin.id === 'annihilation' && character.id === 16) { // John Doe
              displayName = "A powerful version of John Doe with a red and black color scheme wearing a crown.";
            } else if (skin.id === 'friend' && character.id === 13) { // Elliot
              displayName = "A friendly version of Elliot wearing a blue cap, blue scarf, blue shirt, blue pants, and an unzipped blue jacket. Has sleepy black eyes and blue ears.";
            } else if (skin.id === 'milestone1' && character.id === 1) { // C00lkidd Milestone 1
              displayName = "A version of C00lkidd with devil horns and a devil tail, celebrating a special milestone.";
            } else if (skin.id === 'betrayal' && character.id === 18) { // 1X1X1X1 Betrayal
              displayName = "A gender fluid version of 1X1X1X1 with flowing white long hair who questions their original purpose.";
            } else if (skin.id === 'oneeggs' && character.id === 18) { // 1X1X1X1 One Eggs
              displayName = "A chef version of 1X1X1X1 wearing a tall white hat and apron, wielding a spatula instead of glitchy swords. Creates chaotic yet delicious dishes.";
            } else if (skin.id === 'kevin' && character.id === 15) { // Slasher as Kevin
              displayName = "A green furry with the epic face, purple limbs, and a pizza that causes him to hunt down anyone who touches it.";
            } else if (skin.id === 'luisgamercool23' && character.id === 7) { // Guest 1337 as luisgamercool 23
              displayName = "A character with yellow hair, white skin, cool glasses, green jersey, Sonic t-shirt, and cyan long pants. Originates from the Roblox YouTuber Flamingo.";
            } else if (skin.id === 'dumsekkah' && character.id === 10) { // Dusekkar as Dumsekkah
              displayName = "A version of Dusekkar who wears his clothes backwards, has a vacant expression, and frequently walks into walls. He's so clueless he thinks the Roblox logo is a cheese wheel.";
            } else if (skin.id === 'eggletsky' && character.id === 8) { // Shedletsky as Eggletsky
              displayName = "An egg-shaped version of Shedletsky that still maintains his facial features and characteristic appearance, just in egg form.";
            } else if (skin.id === 'yksteldehS' && character.id === 8) { // Shedletsky as yksteldehS
              displayName = "The evil version of Shedletsky who wears a white shirt with text saying 'I ☠ fried chicken' and green shorts. Eats cake instead of fried chicken.";
            } else if (skin.id === 'depressed' && character.id === 17) { // Jane Doe as Depressed
              displayName = "A desaturated version of Jane Doe wearing a dark pink hat and black jacket, constantly missing John Doe.";
            }
            
            if (skin.id !== 'yourself') {
              displayName = `${displayName} (${skin.name})`;
            }
          }
        }
        
        let cardHTML = '';
        
        // Add character image if available
        if (selectedSkins[character.id] === 'yourself' && currentUser) {
          // Use user's profile image for "Yourself" skin
          cardHTML += `<img src="https://images.websim.com/avatar/${currentUser.username}" alt="${currentUser.username}" class="character-image">`;
        } else if (character.id === 8) { // Shedletsky
          cardHTML += `<img src="shedletsky.jpeg" alt="Shedletsky" class="character-image">`;
        } else if (character.id === 13) { // Elliot
          cardHTML += `<img src="elliot.jpeg" alt="Elliot" class="character-image">`;
        } else if (character.id === 3) { // Noob
          cardHTML += `<img src="noob.jpeg" alt="Noob" class="character-image">`;
        } else if (character.id === 2) { // 007n7
          cardHTML += `<img src="007n7.jpeg" alt="007n7" class="character-image">`;
        } else if (character.id === 1) { // C00lkidd
          cardHTML += `<img src="c00lkidd.webp" alt="C00lkidd" class="character-image">`;
        } else if (character.id === 9) { // Builderman
          cardHTML += `<img src="builderman.jpeg" alt="Builderman" class="character-image">`;
        } else if (character.id === 10) { // Dusekkar
          cardHTML += `<img src="dusekkar.jpeg" alt="Dusekkar" class="character-image">`;
        } else if (character.id === 21) { // Gubby
          cardHTML += `<img src="GUBBY NO BG.png" alt="Gubby" class="character-image">`;
        } else if (character.id === 15) { // Slasher
          cardHTML += `<img src="Slasher.In-Game.png" alt="Slasher" class="character-image">`;
        } else if (character.id === 20) { // Pr3typriincess
          cardHTML += `<img src="Screenshot_20250523_112335_Google.jpg" alt="Pr3typriincess" class="character-image">`;
        } else if (character.id === 11) { // TAPH
          cardHTML += `<img src="taph.webp" alt="TAPH" class="character-image">`;
        } else if (character.id === 19) { // Bluudud
          cardHTML += `<img src="bluudude.jpeg" alt="Bluudud" class="character-image">`;
        } else if (character.id === 28) { // King
          cardHTML += `<img src="King_mech.jpeg" alt="King" class="character-image">`;
        } else if (character.id === 33) { // Job Application
          cardHTML += `<img src="images.png" alt="Job Application" class="character-image">`;
        } else if (character.id === 26) { // SalmanPetir1
          cardHTML += `<img src="my avatar.png" alt="SalmanPetir1" class="character-image">`;
        } else if (character.id === 22) { // Noli
          cardHTML += `<img src="noli.webp" alt="Noli" class="character-image">`;
        } else if (character.id === 24) { // Guest 666 (Evil)
          cardHTML += `<img src="Guest666.jpeg" alt="Guest 666 (Evil)" class="character-image">`;
        } else if (character.id === 25) { // Jeff The Killer
          cardHTML += `<img src="jeff the epic face.png" alt="Jeff The Killer" class="character-image">`;
        } else if (character.id === 29) { // Doombringer
          cardHTML += `<img src="mr doombringer.jpg" alt="Doombringer" class="character-image">`;
        } else if (character.id === 27) { // Zombie King
          cardHTML += `<img src="zombie king.jpg" alt="Zombie King" class="character-image">`;
        } else if (character.id === 23) { // Flowers (פרחים)
          cardHTML += `<img src="DO YOU HEAR THE WHISTLE.png" alt="Flowers (פרחים)" class="character-image">`;
        } else if (character.id === 36) { // ALLGODFATHER
          cardHTML += `<img src="shucks.png" alt="ALLGODFATHER" class="character-image">`;
        } else if (character.id === 37) { // Veeronica
          cardHTML += `<img src="gorn larn.png" alt="Veeronica" class="character-image">`;
        } else if (character.id === 38) { // Noseferatu
          cardHTML += `<img src="Nosferatu_Render.webp" alt="Noseferatu" class="character-image">`;
        } else if (character.id === 12) { // Chance
          cardHTML += `<img src="Chance.jpeg" alt="Chance" class="character-image">`;
        } else if (character.id === 14) { // Mafioso
          cardHTML += `<img src="Mafioso.png" alt="Mafioso" class="character-image">`;
        } else if (character.id === 18) { // 1X1X1X1
          cardHTML += `<img src="1x1x1x1.jpeg" alt="1X1X1X1" class="character-image">`;
        } else if (character.id === 7) { // Guest 1337
          cardHTML += `<img src="guest1337.jpeg" alt="Guest 1337" class="character-image">`;
        } else if (character.id === 5) { // Two Time
          cardHTML += `<img src="twotime.jpeg" alt="Two Time" class="character-image">`;
        }
        
        cardHTML += `
          <div class="character-name">${displayName}</div>
          <div class="character-description">${displayDescription}</div>
        `;
        
        characterCard.innerHTML = cardHTML;
        
        // Add skin indicator if character has skins
        if (characterSkins[character.id] && characterSkins[character.id].length > 1) {
          const skinIndicator = document.createElement('div');
          skinIndicator.className = 'skin-indicator';
          skinIndicator.innerHTML = '👕';
          skinIndicator.title = 'Change character skin';
          
          skinIndicator.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent selecting the character
            openSkinsModal(character.id);
          });
          
          characterCard.appendChild(skinIndicator);
        }
        
        characterCard.addEventListener('click', () => {
          characterCard.classList.toggle('selected');
          
          if (characterCard.classList.contains('selected')) {
            selectedCharacters.add(character.id);
            
            // ALLGODFATHER takes over when selected
            if (character.id === 36) {
              document.querySelectorAll('.character-card').forEach(card => {
                const cardName = card.querySelector('.character-name');
                const cardDesc = card.querySelector('.character-description');
                const cardImg = card.querySelector('.character-image');
                
                if (cardName) cardName.textContent = "ALL HAIL ALLGODFATHER";
                if (cardDesc) cardDesc.textContent = "ALL HAIL ALLGODFATHER";
                if (cardImg) cardImg.src = "shucks.png";
                
                // Make all cards selected and prevent deselection
                card.classList.add('selected');
                card.style.pointerEvents = 'none';
              });
              
              // Change header text
              document.querySelector('h2').textContent = "ALL HAIL ALLGODFATHER";
              
              // Change prompt placeholder
              promptInput.placeholder = "ALL HAIL ALLGODFATHER";
              
              // Disable other controls
              addAllBtn.disabled = true;
              clearAllBtn.disabled = true;
              generateBtn.textContent = "GENERATE FOR ALLGODFATHER";
            }
          } else {
            selectedCharacters.delete(character.id);
          }
        });
        
        characterSelection.appendChild(characterCard);
      }
    });
  }
  
  // Function to display custom characters in the character selection
  async function displayCustomCharacters() {
    characterSelection.innerHTML = '';
    
    try {
      // Get current user's custom characters
      const currentUser = await window.websim.getCurrentUser();
      const customChars = await room.collection('custom_character').filter({ username: currentUser.username }).getList();
      
      if (!customChars || customChars.length === 0) {
        characterSelection.innerHTML = `
          <div class="no-custom-characters">
            <p>You haven't created any custom characters yet.</p>
            <button id="no-chars-create-btn" class="create-btn">Create Your First Character</button>
          </div>
        `;
        
        document.getElementById('no-chars-create-btn').addEventListener('click', () => {
          openCharacterCreator();
        });
        
        return;
      }
      
      customChars.forEach(character => {
        const characterCard = document.createElement('div');
        characterCard.className = 'character-card';
        characterCard.dataset.id = `custom_${character.id}`;
        
        if (isForsakenedMode && character.hasForsakenedForm) {
          characterCard.classList.add('forsakened');
        }
        
        if (selectedCharacters.has(`custom_${character.id}`)) {
          characterCard.classList.add('selected');
        }
        
        // Apply forsakened transformation if applicable
        let displayName = character.name;
        let displayDescription = character.description;
        
        if (isForsakenedMode && character.hasForsakenedForm) {
          displayName = character.forsakenedName;
          displayDescription = character.forsakenedDescription;
        }
        
        let cardHTML = '';
        
        // Add character image if available
        if (character.imageUrl) {
          cardHTML += `<img src="${character.imageUrl}" alt="${character.name}" class="character-image">`;
        }
        
        cardHTML += `
          <div class="character-name">${displayName}</div>
          <div class="character-description">${displayDescription}</div>
        `;
        
        characterCard.innerHTML = cardHTML;
        
        characterCard.addEventListener('click', () => {
          characterCard.classList.toggle('selected');
          
          if (characterCard.classList.contains('selected')) {
            selectedCharacters.add(`custom_${character.id}`);
          } else {
            selectedCharacters.delete(`custom_${character.id}`);
          }
        });
        
        characterSelection.appendChild(characterCard);
      });
      
      // Add community characters that have been added to selection
      displayAddedCommunityCharacters();
      
    } catch (error) {
      console.error('Error displaying custom characters:', error);
      characterSelection.innerHTML = `
        <div class="error-message">
          <p>Error loading custom characters. Please try again later.</p>
        </div>
      `;
    }
  }
  
  // Initialize with main characters
  displayCharacters(characterTypes.main);
  
  // Initialize changelog functionality
  versionIndicator.addEventListener('click', () => {
    changelogModal.style.display = 'flex';
  });
  
  closeChangelogBtn.addEventListener('click', () => {
    changelogModal.style.display = 'none';
  });
  
  // Close changelog if clicked outside the content
  changelogModal.addEventListener('click', (e) => {
    if (e.target === changelogModal) {
      changelogModal.style.display = 'none';
    }
  });
  
  // Hide the custom characters button
  if (customCharsBtn) {
    customCharsBtn.style.display = 'none';
  }
  
  // Hide the create character button
  if (createCharacterBtn) {
    createCharacterBtn.style.display = 'none';
  }
  
  // Forsakened mode toggle with warning
  forsakenedToggle.addEventListener('change', () => {
    if (forsakenedToggle.checked) {
      // Show warning before enabling
      forsakenedWarning.style.display = 'flex';
      // Prevent the toggle from changing until confirmed
      forsakenedToggle.checked = false;
    } else {
      // No warning needed when turning off
      isForsakenedMode = false;
      document.body.classList.remove('forsakened');
      displayCharacters(currentDisplayedCharacters);
    }
  });
  
  // Warning proceed button
  warningProceedBtn.addEventListener('click', () => {
    forsakenedWarning.style.display = 'none';
    forsakenedToggle.checked = true;
    isForsakenedMode = true;
    document.body.classList.add('forsakened');
    displayCharacters(currentDisplayedCharacters);
  });
  
  // Warning cancel button
  warningCancelBtn.addEventListener('click', () => {
    forsakenedWarning.style.display = 'none';
    forsakenedToggle.checked = false;
  });
  
  // Generate random example prompts
  const examplePrompts = [
    "The characters enter a Roblox obby competition but the obstacles keep changing",
    "The characters discover a secret area in Robloxia that grants them special powers",
    "The characters build their dream houses but someone keeps griefing them",
    "The characters start a pizza delivery business that accidentally delivers to interdimensional clients",
    "The characters wake up to find Robloxia has been invaded by mysterious NPCs",
    "The characters discover their avatars have been hacked and must find the culprit",
    "The characters accidentally glitch into an unreleased Roblox game",
    "The characters try to host a Roblox talent show but the server keeps crashing",
    "The characters find a portal to the 'deleted items' dimension",
    "The characters discover they can control in-game weather with their emotions"
  ];
  
  // Set a random example prompt
  promptInput.placeholder = examplePrompts[Math.floor(Math.random() * examplePrompts.length)];
  
  // Function to display added community characters
  async function displayAddedCommunityCharacters() {
    if (addedCustomCharacters.size === 0) return;
    
    try {
      const customChars = await room.collection('custom_character').getList();
      
      if (!customChars || customChars.length === 0) return;
      
      // Filter for only the characters that have been added
      const addedChars = customChars.filter(char => addedCustomCharacters.has(char.id));
      
      addedChars.forEach(character => {
        const characterCard = document.createElement('div');
        characterCard.className = 'character-card';
        characterCard.dataset.id = `custom_${character.id}`;
        
        if (isForsakenedMode && character.hasForsakenedForm) {
          characterCard.classList.add('forsakened');
        }
        
        if (selectedCharacters.has(`custom_${character.id}`)) {
          characterCard.classList.add('selected');
        }
        
        // Apply forsakened transformation if applicable
        let displayName = character.name;
        let displayDescription = character.description;
        
        if (isForsakenedMode && character.hasForsakenedForm) {
          displayName = character.forsakenedName;
          displayDescription = character.forsakenedDescription;
        }
        
        characterCard.innerHTML = `
          <div class="character-name">${displayName} (by ${character.username})</div>
          <div class="character-description">${displayDescription}</div>
        `;
        
        characterCard.addEventListener('click', () => {
          characterCard.classList.toggle('selected');
          
          if (characterCard.classList.contains('selected')) {
            selectedCharacters.add(`custom_${character.id}`);
          } else {
            selectedCharacters.delete(`custom_${character.id}`);
          }
        });
        
        characterSelection.appendChild(characterCard);
      });
    } catch (error) {
      console.error('Error displaying added community characters:', error);
    }
  }
  
  // Character filter buttons
  mainCharsBtn.addEventListener('click', () => {
    mainCharsBtn.classList.add('active');
    bgCharsBtn.classList.remove('active');
    fanmadeCharsBtn.classList.remove('active');
    customCharsBtn.classList.remove('active');
    displayCharacters(characterTypes.main);
    
    // Add community characters that have been added to selection
    displayAddedCommunityCharacters();
  });
  
  bgCharsBtn.addEventListener('click', () => {
    bgCharsBtn.classList.add('active');
    mainCharsBtn.classList.remove('active');
    fanmadeCharsBtn.classList.remove('active');
    customCharsBtn.classList.remove('active');
    displayCharacters(characterTypes.background);
    
    // Add community characters that have been added to selection
    displayAddedCommunityCharacters();
  });
  
  fanmadeCharsBtn.addEventListener('click', () => {
    fanmadeCharsBtn.classList.add('active');
    mainCharsBtn.classList.remove('active');
    bgCharsBtn.classList.remove('active');
    customCharsBtn.classList.remove('active');
    
    // First display regular fanmade characters
    displayCharacters(characterTypes.fanmade);
    
    // Then add only the user's own custom characters to the same display
    loadCustomCharactersToFanmade();
  });
  
  customCharsBtn.addEventListener('click', () => {
    customCharsBtn.classList.add('active');
    mainCharsBtn.classList.remove('active');
    bgCharsBtn.classList.remove('active');
    fanmadeCharsBtn.classList.remove('active');
    displayCustomCharacters();
  });
  
  // Add all characters
  addAllBtn.addEventListener('click', () => {
    currentDisplayedCharacters.forEach(id => {
      // Don't select ALLGODFATHER when adding all
      if (id !== 36) {
        selectedCharacters.add(id);
      }
    });
    
    document.querySelectorAll('.character-card').forEach(card => {
      // Don't select ALLGODFATHER card
      if (card.dataset.id !== "36") {
        card.classList.add('selected');
      }
    });
  });
  
  // Clear all characters
  clearAllBtn.addEventListener('click', () => {
    document.querySelectorAll('.character-card').forEach(card => {
      card.classList.remove('selected');
    });
    currentDisplayedCharacters.forEach(id => {
      selectedCharacters.delete(id);
    });
  });
  
  // Generate episode
  generateBtn.addEventListener('click', () => {
    const prompt = promptInput.value.trim() || promptInput.placeholder;
    const length = scriptLength.value;
    
    if (selectedCharacters.size === 0) {
      alert('Please select at least one character for your episode!');
      return;
    }
    
    // Check if 100K option is selected and show warning
    if (length === '7') {
      show100KWarning(() => {
        // Show loading spinner
        loadingSpinner.style.display = 'flex';
        outputContainer.classList.add('active');
        scriptOutput.innerHTML = '';
        
        // Start generation music
        startGenerationMusic();
        
        // Generate the episode script
        generateEpisodeWithCustomCharacters(prompt, Array.from(selectedCharacters), length, isForsakenedMode);
      });
      return;
    }
    
    // Check if 10K option is selected and show warning
    if (length === '6') {
      show10KWarning(() => {
        // Show loading spinner
        loadingSpinner.style.display = 'flex';
        outputContainer.classList.add('active');
        scriptOutput.innerHTML = '';
        
        // Start generation music
        startGenerationMusic();
        
        // Generate the episode script
        generateEpisodeWithCustomCharacters(prompt, Array.from(selectedCharacters), length, isForsakenedMode);
      });
      return;
    }
    
    // Show loading spinner
    loadingSpinner.style.display = 'flex';
    outputContainer.classList.add('active');
    scriptOutput.innerHTML = '';
    
    // Start generation music
    startGenerationMusic();
    
    // Generate the episode script
    generateEpisodeWithCustomCharacters(prompt, Array.from(selectedCharacters), length, isForsakenedMode);
  });
  
  // Add function to show 100K warning
  function show100KWarning(callback) {
    const warningModal = document.createElement('div');
    warningModal.className = 'forsakened-warning';
    warningModal.style.display = 'flex';
    warningModal.innerHTML = `
      <div class="warning-content">
        <div class="caution-tape"></div>
        <h2>Warning: 100,000 Word Script</h2>
        <p>You are about to generate an extremely long episode (100,000+ words) which:</p>
        <ul>
          <li>May take 15-30 minutes to generate</li>
          <li>Could cause performance issues on any device</li>
          <li>Not recommended for mobile devices</li>
          <li>May consume significant system resources</li>
          <li>Could potentially crash your browser</li>
          <li>Will create an extremely large text output</li>
        </ul>
        <p>This option requires extreme patience and a very capable device. Do you want to proceed?</p>
        <div class="warning-buttons">
          <button id="100k-proceed">Wait and Generate</button>
          <button id="100k-normal">Use Normal Length</button>
          <button id="100k-cancel">Cancel</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(warningModal);
    
    // Proceed with 100K generation
    document.getElementById('100k-proceed').addEventListener('click', () => {
      document.body.removeChild(warningModal);
      callback();
    });
    
    // Switch to normal length (3)
    document.getElementById('100k-normal').addEventListener('click', () => {
      document.body.removeChild(warningModal);
      scriptLength.value = '3';
      
      // Show loading spinner
      loadingSpinner.style.display = 'flex';
      outputContainer.classList.add('active');
      scriptOutput.innerHTML = '';
      
      // Generate with normal length
      const prompt = promptInput.value.trim() || promptInput.placeholder;
      generateEpisodeWithCustomCharacters(prompt, Array.from(selectedCharacters), '3', isForsakenedMode);
    });
    
    // Cancel generation
    document.getElementById('100k-cancel').addEventListener('click', () => {
      document.body.removeChild(warningModal);
    });
    
    // Close modal when clicking outside
    warningModal.addEventListener('click', (e) => {
      if (e.target === warningModal) {
        document.body.removeChild(warningModal);
      }
    });
  }

  // Add function to show 10K warning
  function show10KWarning(callback) {
    const warningModal = document.createElement('div');
    warningModal.className = 'forsakened-warning';
    warningModal.style.display = 'flex';
    warningModal.innerHTML = `
      <div class="warning-content">
        <div class="caution-tape"></div>
        <h2>Warning: 10,000 Word Script</h2>
        <p>You are about to generate a very long episode (10,000+ words) which:</p>
        <ul>
          <li>May take several minutes to generate</li>
          <li>Could cause performance issues on weak devices</li>
          <li>Not recommended for mobile devices</li>
          <li>May consume significant system resources</li>
          <li>Could potentially crash your browser</li>
        </ul>
        <p>This option requires patience and a capable device. Do you want to proceed?</p>
        <div class="warning-buttons">
          <button id="10k-proceed">Wait and Generate</button>
          <button id="10k-normal">Use Normal Length</button>
          <button id="10k-cancel">Cancel</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(warningModal);
    
    // Proceed with 10K generation
    document.getElementById('10k-proceed').addEventListener('click', () => {
      document.body.removeChild(warningModal);
      callback();
    });
    
    // Switch to normal length (3)
    document.getElementById('10k-normal').addEventListener('click', () => {
      document.body.removeChild(warningModal);
      scriptLength.value = '3';
      
      // Show loading spinner
      loadingSpinner.style.display = 'flex';
      outputContainer.classList.add('active');
      scriptOutput.innerHTML = '';
      
      // Generate with normal length
      const prompt = promptInput.value.trim() || promptInput.placeholder;
      generateEpisodeWithCustomCharacters(prompt, Array.from(selectedCharacters), '3', isForsakenedMode);
    });
    
    // Cancel generation
    document.getElementById('10k-cancel').addEventListener('click', () => {
      document.body.removeChild(warningModal);
    });
    
    // Close modal when clicking outside
    warningModal.addEventListener('click', (e) => {
      if (e.target === warningModal) {
        document.body.removeChild(warningModal);
      }
    });
  }
  
  // Generate episode with support for custom characters
  async function generateEpisodeWithCustomCharacters(prompt, characterIds, lengthSetting, isForsakened) {
    try {
      // Process character IDs and separate standard and custom characters
      const standardCharIds = [];
      const customCharIds = [];
      
      characterIds.forEach(id => {
        if (typeof id === 'number') {
          standardCharIds.push(id);
        } else if (typeof id === 'string' && id.startsWith('custom_')) {
          customCharIds.push(id.substring(7));
        }
      });
      
      // Get standard characters
      const standardEpisodeCharacters = characters.filter(char => standardCharIds.includes(char.id));
      
      // Get custom characters from database
      let customEpisodeCharacters = [];
      if (customCharIds.length > 0) {
        const allCustomCharacters = await room.collection('custom_character').getList();
        customEpisodeCharacters = allCustomCharacters.filter(char => customCharIds.includes(char.id));
      }
      
      // Build character descriptions
      const standardCharacterDescriptions = standardEpisodeCharacters.map(char => {
        let charName = char.name;
        let charDesc = char.description;
        
        // Apply forsakened transformation if applicable
        if (isForsakened && forsakenedCharacterTransformations[char.id]) {
          const transformed = forsakenedCharacterTransformations[char.id];
          charName = transformed.name;
          charDesc = transformed.description;
        }
        
        // Apply skin modifications
        if (selectedSkins[char.id]) {
          const skin = characterSkins[char.id]?.find(s => s.id === selectedSkins[char.id]);
          if (skin) {
            if (skin.id === 'yourself') {
              charName = currentUser ? currentUser.username : char.name;
            } else {
              charName = `${char.name} (${skin.name})`;
            }
          }
        }
        
        return `${charName}: ${charDesc}`;
      });
      
      // Build custom character descriptions
      const customCharacterDescriptions = customEpisodeCharacters.map(char => {
        let charName = char.name;
        let charDesc = char.description;
        
        // Apply forsakened transformation if applicable
        if (isForsakened && char.hasForsakenedForm) {
          charName = char.forsakenedName;
          charDesc = char.forsakenedDescription;
        }
        
        return `${charName}: ${charDesc}`;
      });
      
      const allCharacterDescriptions = [...standardCharacterDescriptions, ...customCharacterDescriptions].join('\n');
      
      // If no characters are selected, show an error
      if (allCharacterDescriptions.trim() === '') {
        throw new Error("No valid characters selected. Please select at least one character.");
      }
      
      // Build AI prompt
      let aiPrompt = `Create a Roblox Forsaken episode script about: "${prompt}"\n\n`;
      
      // Add wiki mode information
      if (isWikiMode) {
        aiPrompt += `IMPORTANT: Search for more information in the official Forsaken wiki to ensure the characters behave according to the established lore. Only use this for official characters, not custom ones.\n\n`;
      }
      
      // Add what mode information
      if (isWhatMode) {
        aiPrompt += `IMPORTANT: Randomly have characters get flung around during the episode, making them yell in surprise or pain when it happens.\n\n`;
      }
      
      // Add genderswap mode information
      if (isGenderswapMode) {
        aiPrompt += `IMPORTANT: Transform all male characters into female versions. Keep their personalities and roles the same, but refer to them with female pronouns and feminine versions of their names where appropriate. Specifically change Mafioso to "Mafiasa".\n\n`;
      }
      
      // Add 4th wall breaks information
      if (isFourthwallMode) {
        aiPrompt += `IMPORTANT: Characters occasionally break the 4th wall by acknowledging they're in a story or game. They might reference the script, the audience, or even the fact that they're being written. Make these moments feel natural and fitting with the scene.\n\n`;
      }
      
      // Add forsakened mode information
      if (isForsakenedMode) {
        aiPrompt += `IMPORTANT: This is a Forsakened episode, so make it darker, more disturbing, and feature corrupted characters. The world is dangerous and frightening.\n\n`;
      }
      
      // Add script length information
      const lengthGuide = ["very short", "short", "medium-length", "long", "very detailed and long", "extremely long and detailed (10,000+ words)", "100,000 word script"];
      aiPrompt += `Write a ${lengthGuide[lengthSetting-1]} episode script.\n\n`;
      
      // Add character information
      aiPrompt += `Characters in this episode:\n${allCharacterDescriptions}\n\n`;
      
      // Add formatting instructions
      aiPrompt += `Format the episode as a script with character names in ALL CAPS followed by a colon and their dialog or actions. Don't include a narrator - only use the characters' dialog and actions to tell the story. Start with a title.`;
      
      // Call the AI to generate the episode
      console.log("Generating episode with prompt:", aiPrompt);
      
      const completion = await websim.chat.completions.create({
        messages: [
          {
            role: "system",
            content: "You are a creative script writer for the Roblox Forsaken series. You create entertaining and engaging episode scripts featuring the provided characters. Your scripts should match the tone requested (normal or Forsakened mode) and follow the user's prompt."
          },
          {
            role: "user",
            content: aiPrompt
          }
        ]
      });
      
      // Get the generated script from the completion
      let generatedScript = completion.content;
      
      // Format the script with HTML
      generatedScript = generatedScript.replace(/\n\n/g, '</p>\n\n<p>');
      generatedScript = generatedScript.replace(/\n/g, '<br>');
      generatedScript = `<p>${generatedScript}</p>`;
      
      // Sanitize the generated script with DOMPurify
      generatedScript = DOMPurify.sanitize(generatedScript, {
        ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 'i', 'b', 'audio', 'span', 'div'],
        ALLOWED_ATTR: ['src', 'autoplay', 'class', 'style', 'data-*']
      });
      
      // Make TAPH speak only in emojis
      generatedScript = generatedScript.replace(/TAPH: ([^<]+)/g, (match, dialogue) => {
        // Convert dialogue to emojis - simple mapping of common words to emojis
        const emojiMap = {
          'hello': '👋',
          'hi': '👋',
          'yes': '👍',
          'no': '👎',
          'good': '👍',
          'bad': '👎',
          'happy': '😊',
          'sad': '😢',
          'angry': '😠',
          'scared': '😨',
          'confused': '😕',
          'love': '❤️',
          'like': '👍',
          'hate': '💔',
          'help': '🆘',
          'stop': '✋',
          'go': '➡️',
          'come': '⬅️',
          'here': '📍',
          'there': '📍',
          'up': '⬆️',
          'down': '⬇️',
          'left': '⬅️',
          'right': '➡️',
          'fast': '💨',
          'slow': '🐌',
          'big': '📏',
          'small': '🔍',
          'hot': '🔥',
          'cold': '❄️',
          'run': '🏃',
          'walk': '🚶',
          'jump': '⬆️',
          'fall': '⬇️',
          'eat': '🍽️',
          'drink': '🥤',
          'sleep': '😴',
          'wake': '⏰',
          'fight': '⚔️',
          'win': '🏆',
          'lose': '💔',
          'friend': '👥',
          'enemy': '👹',
          'family': '👨‍👩‍👧‍👦',
          'home': '🏠',
          'work': '💼',
          'play': '🎮',
          'game': '🎮',
          'roblox': '🧱',
          'minecraft': '⛏️',
          'fortnite': '🔫',
          'school': '🎓',
          'homework': '📝',
          'test': '✏️',
          'pass': '✅',
          'fail': '❌',
          'money': '💰',
          'rich': '💎',
          'poor': '🪙',
          'car': '🚗',
          'plane': '✈️',
          'boat': '⛵',
          'train': '🚂',
          'bus': '🚌',
          'bike': '🚲',
          'walk': '🚶',
          'run': '🏃',
          'swim': '🏊',
          'fly': '🦅',
          'see': '👁️',
          'hear': '👂',
          'speak': '🗣️',
          'think': '🤔',
          'know': '💡',
          'learn': '📚',
          'teach': '📖',
          'read': '📖',
          'write': '✍️',
          'draw': '🎨',
          'paint': '🖌️',
          'sing': '🎤',
          'dance': '💃',
          'laugh': '😂',
          'cry': '😭',
          'smile': '😊',
          'frown': '🙁',
          'shout': '📢',
          'whisper': '🤫',
          'listen': '👂',
          'watch': '👀',
          'wait': '⏳',
          'time': '⏰',
          'day': '☀️',
          'night': '🌙',
          'morning': '🌅',
          'evening': '🌇',
          'sun': '☀️',
          'moon': '🌙',
          'star': '⭐',
          'rain': '🌧️',
          'snow': '❄️',
          'wind': '💨',
          'fire': '🔥',
          'water': '💧',
          'earth': '🌍',
          'air': '💨',
          'tree': '🌳',
          'flower': '🌸',
          'grass': '🌱',
          'mountain': '⛰️',
          'ocean': '🌊',
          'river': '🏞️',
          'lake': '🏞️',
          'desert': '🏜️',
          'forest': '🌲',
          'city': '🏙️',
          'country': '🏞️',
          'world': '🌍',
          'space': '🚀',
          'moon': '🌙',
          'mars': '🔴',
          'jupiter': '🪐',
          'saturn': '🪐',
          'star': '⭐',
          'galaxy': '🌌',
          'universe': '🌌'
        };
        
        // Convert words to emojis
        let emojiDialogue = dialogue.toLowerCase();
        for (const [word, emoji] of Object.entries(emojiMap)) {
          emojiDialogue = emojiDialogue.replace(new RegExp(`\\b${word}\\b`, 'g'), emoji);
        }
        
        // If no emojis were found, use random emojis
        if (emojiDialogue === dialogue.toLowerCase()) {
          const randomEmojis = ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓', '🤗', '🤔', '🤭', '🤫', '🤥', '😶', '😐', '😑', '😬', '🙄', '😯', '😦', '😧', '😮', '😲', '🥱', '😴', '🤤', '😪', '😵', '🤐', '🥴', '🤢', '🤮', '🤧', '😷', '🤒', '🤕', '🤑', '🤠', '😈', '👿', '👹', '👺', '🤡', '💩', '👻', '💀', '☠️', '👽', '👾', '🤖', '🎃', '😺', '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾', '👐', '🙌', '👏', '🤝', '👍', '👎', '👊', '✊', '🤛', '🤜', '🤞', '✌️', '🤟', '🤘', '👌', '👈', '👉', '👆', '👇', '☝️', '✋', '🤚', '🖐', '🖖', '👋', '🤙', '💪', '🦾', '🦵', '🦿', '🦶', '👣', '👂', '🦻', '👃', '🧠', '🦷', '🦴', '👀', '👁', '👅', '👄', '💋', '🩸', '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '☮️', '✝️', '☪️', '🕉', '☸️', '✡️', '🔯', '🕎', '☯️', '☦️', '🛐', '⛎', '♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓', '🆔', '⚛️', '🉑', '☢️', '☣️', '📴', '📳', '🈶', '🈚', '🈸', '🈺', '🈷️', '✴️', '🆚', '💮', '🉐', '㊙️', '㊗️', '🈴', '🈵', '🈹', '🈲', '🅰️', '🅱️', '🆎', '🆑', '🅾️', '🆘', '❌', '⭕', '🛑', '⛔', '📛', '🚫', '💯', '💢', '♨️', '🚷', '🚯', '🚳', '🚱', '🔞', '📵', '🚭', '❗', '❕', '❓', '❔', '‼️', '⁉️', '🔅', '🔆', '〽️', '⚠️', '🚸', '🔱', '⚜️', '🔰', '♻️', '✅', '🈯', '💹', '❇️', '✳️', '❎', '🌐', '💠', 'Ⓜ️', '🌀', '💤', '🏧', '🚾', '♿', '🅿️', '🈳', '🈂️', '🛂', '🛃', '🛄', '🛅', '🚹', '🚺', '🚼', '🚻', '🚮', '🎦', '📶', '🈁', '🔣', 'ℹ️', '🔤', '🔡', '🔠', '🆖', '🆗', '🆙', '🆒', '🆕', '🆓', '0️⃣', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟', '🔢', '#️⃣', '*️⃣', '⏏️', '▶️', '⏸', '⏯', '⏹', '⏺', '⏭', '⏮', '⏩', '⏪', '⏫', '⏬', '◀️', '🔀', '🔁', '🔂', '🎵', '🎶', '➕', '➖', '➗', '✖️', '♾', '💲', '💱', '™️', '©️', '®️', '〰️', '➰', '➿', '🔚', '🔙', '🔛', '🔝', '🔜', '✔️', '☑️', '🔘', '🔴', '🟠', '🟡', '🟢', '🔵', '🟣', '🟤', '⚫', '⚪', '🟥', '🟧', '🟨', '🟩', '🟦', '🟪', '🟫', '⬛', '⬜', '◼️', '◻️', '◾', '◽', '▪️', '▫️', '🔶', '🔷', '🔸', '🔹', '🔺', '🔻', '💠', '🔳', '🔲', '🏁', '🚩', '🎌', '🏴', '🏳️', '🏳️‍🌈', '🏴‍☠️', '🇦🇨', '🇦🇩', '🇦🇪', '🇦🇫', '🇦🇬', '🇦🇮', '🇦🇱', '🇦🇲', '🇦🇴', '🇦🇶', '🇦🇷', '🇦🇸', '🇦🇹', '🇦🇺', '🇦🇼', '🇦🇽', '🇦🇿', '🇧🇦', '🇧🇧', '🇧🇩', '🇧🇪', '🇧🇫', '🇧🇬', '🇧🇭', '🇧🇮', '🇧🇯', '🇧🇱', '🇧🇲', '🇧🇳', '🇧🇴', '🇧🇶', '🇧🇷', '🇧🇸', '🇧🇹', '🇧🇻', '🇧🇼', '🇧🇾', '🇧🇿', '🇨🇦', '🇨🇨', '🇨🇩', '🇨🇫', '🇨🇬', '🇨🇭', '🇨🇮', '🇨🇰', '🇨🇱', '🇨🇲', '🇨🇳', '🇨🇴', '🇨🇵', '🇨🇷', '🇨🇺', '🇨🇻', '🇨🇼', '🇨🇽', '🇨🇾', '🇨🇿', '🇩🇪', '🇩🇬', '🇩🇯', '🇩🇰', '🇩🇲', '🇩🇴', '🇩🇿', '🇪🇦', '🇪🇨', '🇪🇪', '🇪🇬', '🇪🇭', '🇪🇷', '🇪🇸', '🇪🇹', '🇪🇺', '🇫🇮', '🇫🇯', '🇫🇰', '🇫🇲', '🇫🇴', '🇫🇷', '🇬🇦', '🇬🇧', '🇬🇩', '🇬🇪', '🇬🇫', '🇬🇬', '🇬🇭', '🇬🇮', '🇬🇱', '🇬🇲', '🇬🇳', '🇬🇵', '🇬🇶', '🇬🇷', '🇬🇸', '🇬🇹', '🇬🇺', '🇬🇼', '🇬🇾', '🇭🇰', '🇭🇲', '🇭🇳', '🇭🇷', '🇭🇹', '🇭🇺', '🇮🇨', '🇮🇩', '🇮🇪', '🇮🇱', '🇮🇲', '🇮🇳', '🇮🇴', '🇮🇶', '🇮🇷', '🇮🇸', '🇮🇹', '🇯🇪', '🇯🇲', '🇯🇴', '🇯🇵', '🇰🇪', '🇰🇬', '🇰🇭', '🇰🇮', '🇰🇲', '🇰🇳', '🇰🇵', '🇰🇷', '🇰🇼', '🇰🇾', '🇰🇿', '🇱🇦', '🇱🇧', '🇱🇨', '🇱🇮', '🇱🇰', '🇱🇷', '🇱🇸', '🇱🇹', '🇱🇺', '🇱🇻', '🇱🇾', '🇲🇦', '🇲🇨', '🇲🇩', '🇲🇪', '🇲🇫', '🇲🇬', '🇲🇭', '🇲🇰', '🇲🇱', '🇲🇲', '🇲🇳', '🇲🇴', '🇲🇵', '🇲🇶', '🇲🇷', '🇲🇸', '🇲🇹', '🇲🇺', '🇲🇻', '🇲🇼', '🇲🇽', '🇲🇾', '🇲🇿', '🇳🇦', '🇳🇨', '🇳🇪', '🇳🇫', '🇳🇬', '🇳🇮', '🇳🇱', '🇳🇴', '🇳🇵', '🇳🇷', '🇳🇺', '🇳🇿', '🇴🇲', '🇵🇦', '🇵🇪', '🇵🇫', '🇵🇬', '🇵🇭', '🇵🇰', '🇵🇱', '🇵🇲', '🇵🇳', '🇵🇷', '🇵🇸', '🇵🇹', '🇵🇼', '🇵🇾', '🇶🇦', '🇷🇪', '🇷🇴', '🇷🇸', '🇷🇺', '🇷🇼', '🇸🇦', '🇸🇧', '🇸🇨', '🇸🇩', '🇸🇪', '🇸🇬', '🇸🇭', '🇸🇮', '🇸🇯', '🇸🇰', '🇸🇱', '🇸🇲', '🇸🇳', '🇸🇴', '🇸🇷', '🇸🇸', '🇸🇹', '🇸🇻', '🇸🇽', '🇸🇾', '🇸🇿', '🇹🇦', '🇹🇨', '🇹🇩', '🇹🇫', '🇹🇬', '🇹🇭', '🇹🇯', '🇹🇰', '🇹🇱', '🇹🇲', '🇹🇳', '🇹🇴', '🇹🇷', '🇹🇹', '🇹🇻', '🇹🇼', '🇹🇿', '🇺🇦', '🇺🇬', '🇺🇲', '🇺🇳', '🇺🇸', '🇺🇾', '🇺🇿', '🇻🇦', '🇻🇨', '🇻🇪', '🇻🇬', '🇻🇮', '🇻🇳', '🇻🇺', '🇼🇫', '🇼🇸', '🇽🇰', '🇾🇪', '🇾🇹', '🇿🇦', '🇿🇲', '🇿🇼', '🏴󠁧󠁢󠁥󠁮󠁧󠁿', '🏴󠁧󠁢󠁳󠁣󠁴󠁿', '🏴󠁧󠁢󠁷󠁬󠁳󠁿'];
          const randomEmoji = randomEmojis[Math.floor(Math.random() * randomEmojis.length)];
          emojiDialogue = randomEmoji;
        }
        
        return `TAPH: ${emojiDialogue}`;
      });
      
      // Add fling sound effects if in What mode
      if (isWhatMode && generatedScript.includes("AAAAAAAAAAAAAAAAAAAAAAAAAAAAH")) {
        generatedScript = generatedScript.replace(/AAAAAAAAAAAAAAAAAAAAAAAAAAAAH/g, 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAH<audio src="fling_sound.mp3" autoplay></audio>');
      }
      
      // Update the script output
      scriptOutput.innerHTML = DOMPurify.sanitize(generatedScript, {
        ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 'i', 'b', 'audio', 'span', 'div'],
        ALLOWED_ATTR: ['src', 'autoplay', 'class', 'style', 'data-*']
      });
      currentEpisodeContent = generatedScript;
      
      // Show the custom characters button if it was hidden
      customCharsBtn.style.display = 'block';
      
      // Show the create character button if it was hidden
      createCharacterBtn.style.display = 'block';
      
    } catch (error) {
      console.error("Error generating AI script:", error);
      scriptOutput.innerHTML = `<p>Sorry, there was an error generating your episode. Please try again!</p>
      <p>Error: ${error.message}</p>`;
    } finally {
      loadingSpinner.style.display = 'none';
      // Stop generation music when done
      stopGenerationMusic();
    }
  }
  
  // Initialize database listeners
  document.addEventListener('DOMContentLoaded', () => {
    // Add image preview functionality
    const characterImageInput = document.getElementById('character-image');
    const imagePreview = document.getElementById('image-preview');
    const previewImg = document.getElementById('preview-img');
    
    if (characterImageInput) {
      characterImageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e) => {
            previewImg.src = e.target.result;
            imagePreview.style.display = 'block';
          };
          reader.readAsDataURL(file);
        } else {
          imagePreview.style.display = 'none';
        }
      });
    }
    
    // Add paste prevention to episode title input
    const episodeTitleInput = document.getElementById('episode-title');
    if (episodeTitleInput) {
      episodeTitleInput.addEventListener('paste', (e) => {
        e.preventDefault();
        alert('Pasting into the episode title is not allowed.');
      });
    }
    
    // Add community characters search functionality
    const communityCharactersSearchInput = document.getElementById('community-characters-search-input');
    if (communityCharactersSearchInput) {
      communityCharactersSearchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.trim();
        searchCommunityCharacters(searchTerm);
      });
    }
    
    // Load community episodes for the first time
    loadCommunityEpisodes().then(() => {
      // Load custom characters right after community episodes
      loadCustomCharacters();
      
      // Load community characters
      loadCommunityCharacters();
      
      // Add custom characters to fanmade tab
      if (fanmadeCharsBtn && fanmadeCharsBtn.classList.contains('active')) {
        loadCustomCharactersToFanmade();
      }
    });
    
    // Show the custom characters button
    customCharsBtn.style.display = 'block';
    
    // Show the create character button
    createCharacterBtn.style.display = 'block';
    
    // Set up subscription to episode collection
    room.collection('episode').subscribe(episodes => {
      // Only update if on community tab
      if (document.getElementById('community-tab') && document.getElementById('community-tab').classList.contains('active')) {
        loadCommunityEpisodes().then(() => {
          // Load custom characters after community episodes update
          if (fanmadeCharsBtn && fanmadeCharsBtn.classList.contains('active')) {
            loadCustomCharactersToFanmade();
          }
        });
      }
    });
    
    // Set up subscription to custom character collection using WebsimSocket 2.1 API
    room.collection('custom_character').subscribe((customChars) => {
      // Update characters tab
      if (document.getElementById('characters-tab') && document.getElementById('characters-tab').classList.contains('active')) {
        loadCustomCharacters();
      }
      
      // Update community characters tab
      if (document.getElementById('community-chars-tab') && document.getElementById('community-chars-tab').classList.contains('active')) {
        loadCommunityCharacters();
      }
      
      // Update fanmade tab if active
      if (fanmadeCharsBtn && fanmadeCharsBtn.classList.contains('active')) {
        loadCustomCharactersToFanmade();
      }
      
      // Always refresh custom characters in selection if that filter is active
      if (customCharsBtn && customCharsBtn.classList.contains('active')) {
        displayCustomCharacters();
      }
    });
    
    // Start the 67 chance mechanism
    start67ChanceMechanism();
  });
  
  // "What" mode toggle
  whatToggle.addEventListener('change', () => {
    isWhatMode = whatToggle.checked;
  });
  
  // "Wiki" mode toggle
  wikiToggle.addEventListener('change', () => {
    isWikiMode = wikiToggle.checked;
  });
  
  // "Genderswap" mode toggle
  genderswapToggle.addEventListener('change', () => {
    isGenderswapMode = genderswapToggle.checked;
  });
  
  // "4th Wall Breaks" mode toggle
  fourthwallToggle.addEventListener('change', () => {
    isFourthwallMode = fourthwallToggle.checked;
  });
  
  // Initialize character wiki functionality
  openWikiBtn.addEventListener('click', () => {
    populateCharacterWiki();
    characterWikiModal.style.display = 'flex';
  });
  
  closeWikiBtn.addEventListener('click', () => {
    characterWikiModal.style.display = 'none';
  });
  
  // Close wiki if clicked outside the content
  characterWikiModal.addEventListener('click', (e) => {
    if (e.target === characterWikiModal) {
      characterWikiModal.style.display = 'none';
    }
  });
  
  // Wiki category filtering
  document.querySelectorAll('.wiki-category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.wiki-category-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterWikiCharacters(btn.dataset.category);
    });
  });
  
  // Wiki search functionality
  wikiSearchInput.addEventListener('input', () => {
    const searchTerm = wikiSearchInput.value.toLowerCase();
    const activeCategory = document.querySelector('.wiki-category-btn.active').dataset.category;
    filterWikiCharacters(activeCategory, searchTerm);
  });
  
  // Function to populate the character wiki
  function populateCharacterWiki() {
    wikiCharactersContainer.innerHTML = '';
    
    // Add built-in characters
    characters.forEach(character => {
      const characterCard = document.createElement('div');
      characterCard.className = 'wiki-character-card';
      characterCard.dataset.id = character.id;
      
      // Determine character category
      let categoryName = 'Unknown';
      let categoryClass = '';
      
      if (characterTypes.main.includes(character.id)) {
        categoryName = 'Main Character';
        categoryClass = 'main';
      } else if (characterTypes.background.includes(character.id)) {
        categoryName = 'Background Character';
        categoryClass = 'background';
      } else if (characterTypes.fanmade.includes(character.id)) {
        categoryName = 'Fanmade Character';
        categoryClass = 'fanmade';
      }
      
      let cardContent = `
        <div class="wiki-character-name">${character.name}</div>
        <div class="wiki-character-description">${character.description}</div>
        <div class="wiki-character-category ${categoryClass}">${categoryName}</div>
      `;
      
      // Add skins information if applicable
      if (characterSkins[character.id] && characterSkins[character.id].length > 1) {
        cardContent += `<div class="wiki-character-skins">
          <div class="wiki-character-skins-title">Available Skins:</div>
          <ul class="skins-list">`;
        
        characterSkins[character.id].forEach(skin => {
          if (skin.id !== 'default') {
            cardContent += `<li>${skin.name}: ${skin.description}</li>`;
          }
        });
        
        cardContent += `</ul></div>`;
      }
      
      // Add forsakened transformation if applicable
      if (forsakenedCharacterTransformations[character.id]) {
        const transformation = forsakenedCharacterTransformations[character.id];
        cardContent += `
          <div class="wiki-character-forsakened">
            <div class="wiki-character-forsakened-title">Forsakened Form:</div>
            <div class="wiki-character-forsakened-description">${transformation.description}</div>
          </div>
        `;
      }
      
      characterCard.innerHTML = cardContent;
      wikiCharactersContainer.appendChild(characterCard);
    });
    
    // Add custom characters
    try {
      // Using WebsimSocket 2.1 API
      room.collection('custom_character').getList().then(({data: customCharacters}) => {
        if (!customCharacters || customCharacters.length === 0) return;
        
        customCharacters.forEach(character => {
          const characterCard = document.createElement('div');
          characterCard.className = 'wiki-character-card custom';
          characterCard.dataset.id = `custom_${character.id}`;
          
          // Determine character category
          let categoryName = 'Unknown';
          let categoryClass = '';
          
          if (character.category === 'main') {
            categoryName = 'Main Character (Custom)';
            categoryClass = 'main';
          } else if (character.category === 'background') {
            categoryName = 'Background Character (Custom)';
            categoryClass = 'background';
          } else if (character.category === 'fanmade') {
            categoryName = 'Fanmade Character (Custom)';
            categoryClass = 'fanmade';
          }
          
          let cardContent = `
            <div class="wiki-character-name">${character.name}</div>
            <div class="wiki-character-description">${character.description}</div>
            <div class="wiki-character-category ${categoryClass}">${categoryName}</div>
          `;
          
          // Add forsakened form if applicable
          if (character.hasForsakenedForm) {
            cardContent += `
              <div class="wiki-character-forsakened">
                <div class="wiki-character-forsakened-title">Forsakened Form:</div>
                <div class="wiki-character-forsakened-description">${character.forsakenedDescription}</div>
              </div>
            `;
          }
          
          characterCard.innerHTML = cardContent;
          wikiCharactersContainer.appendChild(characterCard);
        });
      }).catch(error => {
        console.error('Error loading custom characters for wiki:', error);
      });
    } catch (error) {
      console.error('Error loading custom characters for wiki:', error);
    }
  }
  
  // Function to filter wiki characters by category and search term
  function filterWikiCharacters(category, searchTerm = '') {
    const cards = document.querySelectorAll('.wiki-character-card');
    
    cards.forEach(card => {
      const charId = card.dataset.id;
      const isCustom = charId.startsWith('custom_');
      const charName = card.querySelector('.wiki-character-name').textContent.toLowerCase();
      const charDesc = card.querySelector('.wiki-character-description').textContent.toLowerCase();
      
      // Category filter
      let categoryMatch = category === 'all';
      
      if (!isCustom) {
        // Built-in characters
        const numericId = parseInt(charId);
        if (category === 'main' && characterTypes.main.includes(numericId)) categoryMatch = true;
        if (category === 'background' && characterTypes.background.includes(numericId)) categoryMatch = true;
        if (category === 'fanmade' && characterTypes.fanmade.includes(numericId)) categoryMatch = true;
      } else {
        // Custom characters
        const customCategory = card.querySelector('.wiki-character-category').textContent.toLowerCase();
        if (category === 'main' && customCategory.includes('main')) categoryMatch = true;
        if (category === 'background' && customCategory.includes('background')) categoryMatch = true;
        if (category === 'fanmade' && customCategory.includes('fanmade')) categoryMatch = true;
      }
      
      // Search term filter
      const searchMatch = searchTerm === '' || 
                          charName.includes(searchTerm) || 
                          charDesc.includes(searchTerm);
      
      if (categoryMatch && searchMatch) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }
  
  // Close skins modal
  closeSkinsBtn.addEventListener('click', () => {
    characterSkinsModal.style.display = 'none';
  });
  
  // Close skins modal if clicked outside the content
  characterSkinsModal.addEventListener('click', (e) => {
    if (e.target === characterSkinsModal) {
      characterSkinsModal.style.display = 'none';
    }
  });
  
  // Open skins modal for a character
  function openSkinsModal(characterId) {
    const character = characters.find(c => c.id === parseInt(characterId));
    if (!character) return;
    
    const skins = characterSkins[characterId];
    if (!skins || skins.length <= 1) {
      alert('This character has no alternate skins available.');
      return;
    }
    
    // Populate character info
    skinCharacterInfo.innerHTML = `
      <div class="skin-character-name">${character.name}</div>
      <div class="skin-character-description">${character.description}</div>
    `;
    
    // Populate skins grid
    skinsGrid.innerHTML = '';
    skins.forEach(skin => {
      const skinCard = document.createElement('div');
      skinCard.className = 'skin-card';
      skinCard.dataset.skinId = skin.id;
      
      if (selectedSkins[characterId] === skin.id) {
        skinCard.classList.add('selected');
      }
      
      skinCard.innerHTML = `
        <div class="skin-name">${skin.name}</div>
        <div class="skin-description">${skin.description}</div>
      `;
      
      skinCard.addEventListener('click', () => {
        // Check if this is the "Yourself" skin
        if (skin.id === 'yourself') {
          // If another character is already using "Yourself" skin, remove it
          if (currentYourselfCharacter && currentYourselfCharacter !== characterId) {
            delete selectedSkins[currentYourselfCharacter];
            currentYourselfCharacter = null;
          }
          
          // If this character is already using "Yourself" skin, remove it
          if (currentYourselfCharacter === characterId) {
            delete selectedSkins[characterId];
            currentYourselfCharacter = null;
          } else {
            // Apply "Yourself" skin to this character
            selectedSkins[characterId] = skin.id;
            currentYourselfCharacter = characterId;
          }
        } else {
          // For other skins, normal behavior
          if (skin.id === 'default') {
            delete selectedSkins[characterId];
            // If this character was using "Yourself" skin, clear the tracking
            if (currentYourselfCharacter === characterId) {
              currentYourselfCharacter = null;
            }
          } else {
            selectedSkins[characterId] = skin.id;
            // If this character was using "Yourself" skin, clear the tracking
            if (currentYourselfCharacter === characterId) {
              currentYourselfCharacter = null;
            }
          }
        }
        
        // Update skin card selection visually
        document.querySelectorAll('.skin-card').forEach(card => {
          card.classList.remove('selected');
        });
        
        // Show selected skin
        if (selectedSkins[characterId]) {
          const selectedSkin = skins.find(s => s.id === selectedSkins[characterId]);
          if (selectedSkin) {
            const selectedCard = document.querySelector(`[data-skin-id="${selectedSkin.id}"]`);
            if (selectedCard) {
              selectedCard.classList.add('selected');
            }
          }
        } else {
          // Default skin is selected
          const defaultCard = document.querySelector(`[data-skin-id="default"]`);
          if (defaultCard) {
            defaultCard.classList.add('selected');
          }
        }
        
        // Update character cards to show selected skin
        updateCharacterCards();
      });
      
      skinsGrid.appendChild(skinCard);
    });
    
    characterSkinsModal.style.display = 'flex';
  }
  
  // Update character cards to reflect selected skins
  function updateCharacterCards() {
    document.querySelectorAll('.character-card').forEach(card => {
      const charId = card.dataset.id;
      if (selectedSkins[charId]) {
        card.classList.add('has-skin');
        
        // Update character name and description if needed
        const skin = characterSkins[charId]?.find(s => s.id === selectedSkins[charId]);
        if (skin) {
          const nameEl = card.querySelector('.character-name');
          if (nameEl) {
            // Get the base character name
            const baseCharacter = characters.find(c => c.id === parseInt(charId));
            if (baseCharacter) {
              if (skin.id === 'yourself' && currentUser) {
                nameEl.textContent = currentUser.username;
              } else {
                nameEl.textContent = `${baseCharacter.name} (${skin.name})`;
              }
            }
          }
          
          // Update character image for "Yourself" skin
          const imgEl = card.querySelector('.character-image');
          if (imgEl && skin.id === 'yourself' && currentUser) {
            imgEl.src = `https://images.websim.com/avatar/${currentUser.username}`;
            imgEl.alt = currentUser.username;
          }
        }
      } else {
        card.classList.remove('has-skin');
        
        // Reset to default name if needed
        const nameEl = card.querySelector('.character-name');
        if (nameEl) {
          const baseCharacter = characters.find(c => c.id === parseInt(charId));
          if (baseCharacter) {
            nameEl.textContent = baseCharacter.name;
          }
        }
        
        // Reset to default image if needed
        const imgEl = card.querySelector('.character-image');
        if (imgEl) {
          const charIdNum = parseInt(charId);
          // Reset to default image based on character ID
          if (charIdNum === 8) { // Shedletsky
            imgEl.src = 'shedletsky.jpeg';
            imgEl.alt = 'Shedletsky';
          } else if (charIdNum === 13) { // Elliot
            imgEl.src = 'elliot.jpeg';
            imgEl.alt = 'Elliot';
          } else if (charIdNum === 3) { // Noob
            imgEl.src = 'noob.jpeg';
            imgEl.alt = 'Noob';
          } else if (charIdNum === 2) { // 007n7
            imgEl.src = '007n7.jpeg';
            imgEl.alt = '007n7';
          } else if (charIdNum === 1) { // C00lkidd
            imgEl.src = 'c00lkidd.webp';
            imgEl.alt = 'C00lkidd';
          } else if (charIdNum === 9) { // Builderman
            imgEl.src = 'builderman.jpeg';
            imgEl.alt = 'Builderman';
          } else if (charIdNum === 10) { // Dusekkar
            imgEl.src = 'dusekkar.jpeg';
            imgEl.alt = 'Dusekkar';
          } else if (charIdNum === 21) { // Gubby
            imgEl.src = 'GUBBY NO BG.png';
            imgEl.alt = 'Gubby';
          } else if (charIdNum === 15) { // Slasher
            imgEl.src = 'Slasher.In-Game.png';
            imgEl.alt = 'Slasher';
          } else if (charIdNum === 14) { // Mafioso
            imgEl.src = 'Mafioso.png';
            imgEl.alt = 'Mafioso';
          } else if (charIdNum === 16) { // John Doe
            imgEl.src = 'JohnDoeROBLOXAvatar2011.webp';
            imgEl.alt = 'John Doe';
          } else if (charIdNum === 18) { // 1X1X1X1
            imgEl.src = '1x1x1x1_model.webp';
            imgEl.alt = '1X1X1X1';
          } else if (charIdNum === 20) { // Pr3typriincess
            imgEl.src = 'Screenshot_20250523_112335_Google.jpg';
            imgEl.alt = 'Pr3typriincess';
          } else if (charIdNum === 11) { // TAPH
            imgEl.src = 'taph.webp';
            imgEl.alt = 'TAPH';
          } else if (charIdNum === 19) { // Bluudud
            imgEl.src = 'bluudude.jpeg';
            imgEl.alt = 'Bluudud';
          } else if (charIdNum === 28) { // King
            imgEl.src = 'King_mech.jpeg';
            imgEl.alt = 'King';
          } else if (charIdNum === 33) { // Job Application
            imgEl.src = 'images.png';
            imgEl.alt = 'Job Application';
          } else if (charIdNum === 26) { // SalmanPetir1
            imgEl.src = 'my avatar.png';
            imgEl.alt = 'SalmanPetir1';
          } else if (charIdNum === 22) { // Noli
            imgEl.src = 'noli.webp';
            imgEl.alt = 'Noli';
          } else if (charIdNum === 24) { // Guest 666 (Evil)
            imgEl.src = 'Guest666.jpeg';
            imgEl.alt = 'Guest 666 (Evil)';
          } else if (charIdNum === 25) { // Jeff The Killer
            imgEl.src = 'jeff the epic face.png';
            imgEl.alt = 'Jeff The Killer';
          } else if (charIdNum === 29) { // Doombringer
            imgEl.src = 'mr doombringer.jpg';
            imgEl.alt = 'Doombringer';
          } else if (charIdNum === 27) { // Zombie King
            imgEl.src = 'zombie king.jpg';
            imgEl.alt = 'Zombie King';
          } else if (charIdNum === 23) { // Flowers (פרחים)
            imgEl.src = 'DO YOU HEAR THE WHISTLE.png';
            imgEl.alt = 'Flowers (פרחים)';
          } else if (charIdNum === 36) { // ALLGODFATHER
            imgEl.src = 'shucks.png';
            imgEl.alt = 'ALLGODFATHER';
          } else if (charIdNum === 37) { // Veeronica
            imgEl.src = 'gorn larn.png';
            imgEl.alt = 'Veeronica';
          }
        }
      }
    });
  }
  
  // Radio player elements
  const radioPlayer = document.getElementById('radio-player');
  const radioPlaylist = document.getElementById('radio-playlist');
  const songDisplay = document.getElementById('song-display');
  const radioSelectionModal = document.getElementById('radio-selection-modal');
  const autoPlayBtn = document.getElementById('auto-play-btn');
  const manualSelectBtn = document.getElementById('manual-select-btn');
  const closeRadioSelectionBtn = document.getElementById('close-radio-selection');
  
  // Radio player state
  let currentAudio = null;
  let isPlaying = false;
  let currentSongIndex = 0;
  let playlistVisible = false;
  let songDisplayTimeout = null;
  let autoPlayMode = false;
  
  // Playlist songs
  const playlist = [
    {
      file: 'toby fox - UNDERTALE Soundtrack - 77 ASGORE (1).mp3',
      title: 'ASGORE - UNDERTALE'
    },
    {
      file: 'Wii Party Soundtrack - Main Menu Music.mp3',
      title: 'Wii Party - Main Menu'
    },
    {
      file: 'Mii Editor - Mii Maker (Wii U) Music [ ezmp3.cc ].mp3',
      title: 'Mii Maker Music'
    },
    {
      file: 'Creative Exercise   Mario Paint Music Extended.mp3',
      title: 'Mario Paint - Creative Exercise'
    },
    {
      file: 'Shploink Overdose.mp3',
      title: 'Shploink Overdose'
    },
    {
      file: '11. John Doe Chase Theme.mp3',
      title: 'John Doe Chase Theme'
    },
    {
      file: 'READY OR NOT - c00lkidd Chase Theme _ Forsaken OST.mp3',
      title: 'Ready Or Not'
    },
    {
      file: 'CREATION OF HATRED _ 1x1x1x1 vs Shedletsky Theme (FORSAKEN).mp3',
      title: 'Creation of Hatred'
    },
    {
      file: 'Super Mario 64 Soundtrack - Dire, Dire Docks.mp3',
      title: 'Super Mario 64 - Dire, Dire Docks'
    },
    {
      file: 'Roblox - Bee Swarm Simulator - Wax.mp3',
      title: 'Bee Swarm Simulator - Wax'
    }
  ];
  
  // Initialize radio player
  function initRadioPlayer() {
    // Radio player click handler
    radioPlayer.addEventListener('click', (e) => {
      e.stopPropagation();
      
      // Show selection modal instead of immediately playing
      radioSelectionModal.style.display = 'flex';
    });
    
    // Auto play button handler
    autoPlayBtn.addEventListener('click', () => {
      autoPlayMode = true;
      radioSelectionModal.style.display = 'none';
      playCurrentSong();
    });
    
    // Manual select button handler
    manualSelectBtn.addEventListener('click', () => {
      autoPlayMode = false;
      radioSelectionModal.style.display = 'none';
      
      // Show playlist for manual selection
      showMusicSelectionScreen();
    });
    
    // Close radio selection modal
    closeRadioSelectionBtn.addEventListener('click', () => {
      radioSelectionModal.style.display = 'none';
    });
    
    // Close radio selection modal when clicking outside
    radioSelectionModal.addEventListener('click', (e) => {
      if (e.target === radioSelectionModal) {
        radioSelectionModal.style.display = 'none';
      }
    });
    
    // Playlist item click handlers
    document.querySelectorAll('.playlist-item').forEach((item, index) => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        currentSongIndex = index;
        playCurrentSong();
        updatePlaylistUI();
      });
    });
    
    // Close playlist when clicking elsewhere
    document.addEventListener('click', (e) => {
      if (!radioPlayer.contains(e.target) && !radioPlaylist.contains(e.target)) {
        playlistVisible = false;
        radioPlaylist.classList.remove('show');
      }
    });
  }
  
  // Play current song
  function playCurrentSong() {
    // Stop current audio if playing
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    
    const song = playlist[currentSongIndex];
    currentAudio = new Audio(song.file);
    currentAudio.volume = 0.5; // Set volume to 50%
    
    currentAudio.addEventListener('ended', () => {
      // Auto-play next song
      currentSongIndex = (currentSongIndex + 1) % playlist.length;
      playCurrentSong();
      updatePlaylistUI();
    });
    
    currentAudio.addEventListener('error', (e) => {
      console.error('Error playing audio:', e);
      // Try next song on error
      currentSongIndex = (currentSongIndex + 1) % playlist.length;
      playCurrentSong();
      updatePlaylistUI();
    });
    
    currentAudio.play().then(() => {
      isPlaying = true;
      radioPlayer.classList.add('playing');
      showSongTitle(song.title);
      updatePlaylistUI();
    }).catch(error => {
      console.error('Error playing audio:', error);
      isPlaying = false;
      radioPlayer.classList.remove('playing');
    });
  }
  
  // Pause current song
  function pauseCurrentSong() {
    if (currentAudio) {
      currentAudio.pause();
    }
    isPlaying = false;
    radioPlayer.classList.remove('playing');
  }
  
  // Show song title
  function showSongTitle(title) {
    songDisplay.textContent = `Now Playing: ${title}`;
    songDisplay.classList.add('show');
    
    // Clear existing timeout
    if (songDisplayTimeout) {
      clearTimeout(songDisplayTimeout);
    }
    
    // Hide after 4 seconds
    songDisplayTimeout = setTimeout(() => {
      songDisplay.classList.remove('show');
    }, 4000);
  }
  
  // Update playlist UI
  function updatePlaylistUI() {
    document.querySelectorAll('.playlist-item').forEach((item, index) => {
      if (index === currentSongIndex && isPlaying) {
        item.classList.add('current');
      } else {
        item.classList.remove('current');
      }
    });
  }
  
  // Show music selection screen
  function showMusicSelectionScreen() {
    // Create and show music selection modal
    const musicSelectionModal = document.createElement('div');
    musicSelectionModal.className = 'radio-selection-modal';
    musicSelectionModal.style.display = 'flex';
    musicSelectionModal.innerHTML = `
      <div class="radio-selection-content">
        <h2>Select Music</h2>
        <p>Choose which song you'd like to play:</p>
        <div class="music-selection-grid">
          ${playlist.map((song, index) => `
            <button class="music-selection-btn" data-index="${index}">
              <span class="music-title">${song.title}</span>
            </button>
          `).join('')}
        </div>
        <button class="close-radio-btn" id="close-music-selection">Cancel</button>
      </div>
    `;
    
    document.body.appendChild(musicSelectionModal);
    
    // Add event listeners for music selection buttons
    musicSelectionModal.querySelectorAll('.music-selection-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const index = parseInt(btn.dataset.index);
        currentSongIndex = index;
        playCurrentSong();
        updatePlaylistUI();
        document.body.removeChild(musicSelectionModal);
      });
    });
    
    // Add event listener for close button
    const closeMusicSelectionBtn = musicSelectionModal.querySelector('#close-music-selection');
    closeMusicSelectionBtn.addEventListener('click', () => {
      document.body.removeChild(musicSelectionModal);
    });
    
    // Close modal when clicking outside
    musicSelectionModal.addEventListener('click', (e) => {
      if (e.target === musicSelectionModal) {
        document.body.removeChild(musicSelectionModal);
      }
    });
  }
  
  // Initialize radio player
  initRadioPlayer();
  
  // Check for first visit when page loads
  checkFirstVisit();
  
  // Check for 67 trigger on page load with 1/10 chance
  if (Math.random() < 0.1) {
    trigger67Effect();
  }
  
  // Initialize Christmas event - already defined above
  initChristmasEvent();

  // Add this function to handle Christmas event initialization
  function initChristmasEvent() {
    // Load Christmas event data when the page loads
    loadChristmasEventData();
    
    // Set up interval to update event timer
    setInterval(() => {
      updateEventTimer();
    }, 60000); // Update every minute
  }

  // Function to update event timer
  function updateEventTimer() {
    const timerElement = document.getElementById('event-timer');
    if (!timerElement || !window.christmasEvent) return;
    
    const now = new Date();
    const endDate = new Date(window.christmasEvent.endDate);
    
    if (now >= endDate) {
      timerElement.textContent = 'Event has ended';
      return;
    }
    
    const timeLeft = endDate - now;
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    
    timerElement.textContent = `Event ends in: ${days}d ${hours}h ${minutes}m`;
  }
  
  // Add these variables at the top of the file with other state variables
  let chance67Interval = null;
  let current67Chance = 100; // Start with 1/100 chance
  let last67Check = Date.now();

  // Add this function to start the 67 chance mechanism
  function start67ChanceMechanism() {
    if (chance67Interval) {
      clearInterval(chance67Interval);
    }
    
    chance67Interval = setInterval(() => {
      const now = Date.now();
      if (now - last67Check >= 5000) { // 5 seconds
        last67Check = now;
        
        if (Math.random() < 1/current67Chance) {
          // Trigger the 67 effect
          trigger67Effect();
          // Reset chance back to 1/100
          current67Chance = 100;
        } else {
          // Decrease chance by 1 (minimum 1/2)
          current67Chance = Math.max(2, current67Chance - 1);
        }
      }
    }, 1000); // Check every second
  }

  // Add this function to stop the 67 chance mechanism
  function stop67ChanceMechanism() {
    if (chance67Interval) {
      clearInterval(chance67Interval);
      chance67Interval = null;
    }
  }

  // Function to trigger the 67 effect
  function trigger67Effect() {
    // Reset the chance back to 1/100 when effect is triggered
    if (typeof current67Chance !== 'undefined') {
      current67Chance = 100;
    }
    
    const flashImage = document.createElement('div');
    flashImage.style.position = 'fixed';
    flashImage.style.top = '0';
    flashImage.style.left = '0';
    flashImage.style.width = '100%';
    flashImage.style.height = '100%';
    flashImage.style.backgroundImage = 'url("ayyyyy 67.png")';
    flashImage.style.backgroundSize = 'cover';
    flashImage.style.backgroundPosition = 'center';
    flashImage.style.zIndex = '9999';
    flashImage.style.display = 'block';
    flashImage.style.animation = 'flash 0.3s infinite';
    
    document.body.appendChild(flashImage);
    
    // Create audio element with echo and deep effect
    const audio = new Audio('AY 67 meme sound effect.mp3');
    audio.loop = true;
    audio.volume = 0.7;
    
    // Create audio context for echo and deep effects
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const source = audioContext.createMediaElementSource(audio);
    const delay = audioContext.createDelay();
    const feedback = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    // Set up echo
    delay.delayTime.value = 0.3;
    feedback.gain.value = 0.5;
    filter.type = 'lowpass';
    filter.frequency.value = 300;
    
    // Connect nodes
    source.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(filter);
    filter.connect(audioContext.destination);
    source.connect(audioContext.destination);
    
    audio.play().catch(error => {
      console.error('Error playing audio:', error);
    });
    
    // Add CSS animation for flashing
    const style = document.createElement('style');
    style.textContent = `
      @keyframes flash {
        0% { opacity: 1; }
        50% { opacity: 0.3; }
        100% { opacity: 1; }
      }
    `;
    document.head.appendChild(style);
    
    // Add a button to stop the effect
    const stopButton = document.createElement('button');
    stopButton.textContent = 'Stop';
    stopButton.style.position = 'fixed';
    stopButton.style.bottom = '20px';
    stopButton.style.right = '20px';
    stopButton.style.zIndex = '10000';
    stopButton.style.padding = '10px 20px';
    stopButton.style.backgroundColor = '#ff0000';
    stopButton.style.color = 'white';
    stopButton.style.border = 'none';
    stopButton.style.borderRadius = '5px';
    stopButton.style.cursor = 'pointer';
    stopButton.style.fontSize = '16px';
    
    stopButton.addEventListener('click', () => {
      flashImage.remove();
      audio.pause();
      audioContext.close();
      stopButton.remove();
      style.remove();
    });
    
    document.body.appendChild(stopButton);
  }
});