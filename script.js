// Default Configuration
const defaultConfig = {
  main_headline: "Klausurenkurs auf Examensniveau – Gezielt, strukturiert und prüfungsnah",
  module_a_title: "Modul A",
  module_b_title: "Modul B",
  intensive_1_title: "Intensivklausuren I",
  intensive_2_title: "Intensivklausuren II",
  primary_color: "#6facff",
  secondary_color: "#4a8fe6",
  background_color: "#ffffff",
  surface_color: "#f5f5f7",
  text_color: "#1d1d1f"
};

// FAQ Accordion functionality
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', function() {
    const faqItem = this.closest('.faq-item');
    const isActive = faqItem.classList.contains('active');

    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
      if (item !== faqItem) {
        item.classList.remove('active');
      }
    });

    // Toggle current FAQ item
    faqItem.classList.toggle('active');
  });
});

// Module expansion functionality
document.querySelectorAll('.module-header').forEach(header => {
  header.addEventListener('click', function() {
    const card = this.closest('.module-card');
    const isExpanded = card.classList.contains('expanded');

    // Close all other cards
    document.querySelectorAll('.module-card').forEach(c => {
      if (c !== card) {
        c.classList.remove('expanded');
      }
    });

    // Toggle current card
    card.classList.toggle('expanded');
  });
});

// Configuration change handler
async function onConfigChange(config) {
  // Update text content
  const mainHeadline = document.getElementById('main-headline');
  if (mainHeadline) {
    mainHeadline.textContent = config.main_headline || defaultConfig.main_headline;
  }

  const moduleATitleElements = document.querySelectorAll('#module-a-title');
  moduleATitleElements.forEach(el => {
    el.textContent = config.module_a_title || defaultConfig.module_a_title;
  });

  const moduleBTitleElements = document.querySelectorAll('#module-b-title');
  moduleBTitleElements.forEach(el => {
    el.textContent = config.module_b_title || defaultConfig.module_b_title;
  });

  const intensive1TitleElements = document.querySelectorAll('#intensive-1-title');
  intensive1TitleElements.forEach(el => {
    el.textContent = config.intensive_1_title || defaultConfig.intensive_1_title;
  });

  const intensive2TitleElements = document.querySelectorAll('#intensive-2-title');
  intensive2TitleElements.forEach(el => {
    el.textContent = config.intensive_2_title || defaultConfig.intensive_2_title;
  });

  // Update colors
  const primaryColor = config.primary_color || defaultConfig.primary_color;
  const secondaryColor = config.secondary_color || defaultConfig.secondary_color;
  const backgroundColor = config.background_color || defaultConfig.background_color;
  const surfaceColor = config.surface_color || defaultConfig.surface_color;
  const textColor = config.text_color || defaultConfig.text_color;

  document.body.style.background = backgroundColor;
  document.body.style.color = textColor;

  // Apply colors to various elements
  const expectationIcons = document.querySelectorAll('.expectation-icon');
  expectationIcons.forEach(icon => {
    icon.style.background = `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`;
  });

  const moduleCards = document.querySelectorAll('.module-card');
  moduleCards.forEach(card => {
    card.style.background = surfaceColor;
  });

  const expandIcons = document.querySelectorAll('.expand-icon, .faq-icon');
  expandIcons.forEach(icon => {
    icon.style.background = primaryColor;
  });

  const checkIcons = document.querySelectorAll('.check-icon');
  checkIcons.forEach(icon => {
    icon.style.background = primaryColor;
  });

  const reviewCards = document.querySelectorAll('.review-card');
  reviewCards.forEach(card => {
    card.style.background = `linear-gradient(135deg, ${primaryColor}15 0%, ${primaryColor}10 100%)`;
    card.style.borderLeftColor = primaryColor;
  });

  // Update table header
  const tableHeaders = document.querySelectorAll('.course-table thead');
  tableHeaders.forEach(header => {
    header.style.background = `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`;
  });

  // Create dynamic style element
  const existingStyle = document.getElementById('dynamic-styles');
  if (existingStyle) {
    existingStyle.remove();
  }

  const style = document.createElement('style');
  style.id = 'dynamic-styles';
  style.textContent = `
    .timeline::before { background: ${primaryColor} !important; }
    .timeline-item::before {
      background: ${primaryColor} !important;
      box-shadow: 0 0 0 2px ${primaryColor} !important;
    }
    .location-badge:hover {
      background: ${primaryColor} !important;
      color: white !important;
    }
    .expectation-card:hover {
      box-shadow: 0 8px 30px ${primaryColor}44 !important;
    }
    .review-card:hover {
      box-shadow: 0 8px 30px ${primaryColor}33 !important;
    }
    .date-card:hover {
      box-shadow: 0 0.25rem 0.75rem ${primaryColor}33 !important;
    }
    .date-card-title {
      color: ${primaryColor} !important;
    }
    .btn-primary {
      background: linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%) !important;
      box-shadow: 0 4px 20px ${primaryColor}4d !important;
    }
    .btn-primary:hover {
      box-shadow: 0 8px 30px ${primaryColor}66 !important;
    }
    .btn-secondary {
      border-color: ${primaryColor} !important;
      color: ${secondaryColor} !important;
    }
    .btn-secondary:hover {
      background: ${primaryColor} !important;
      color: white !important;
      box-shadow: 0 4px 20px ${primaryColor}4d !important;
    }
    .faq-item:hover {
      box-shadow: 0 4px 20px ${primaryColor}26 !important;
    }
  `;
  document.head.appendChild(style);
}

// Capability mapping for SDK
function mapToCapabilities(config) {
  return {
    recolorables: [
      {
        get: () => config.background_color || defaultConfig.background_color,
        set: (value) => {
          config.background_color = value;
          if (window.elementSdk) {
            window.elementSdk.setConfig({ background_color: value });
          }
        }
      },
      {
        get: () => config.surface_color || defaultConfig.surface_color,
        set: (value) => {
          config.surface_color = value;
          if (window.elementSdk) {
            window.elementSdk.setConfig({ surface_color: value });
          }
        }
      },
      {
        get: () => config.text_color || defaultConfig.text_color,
        set: (value) => {
          config.text_color = value;
          if (window.elementSdk) {
            window.elementSdk.setConfig({ text_color: value });
          }
        }
      },
      {
        get: () => config.primary_color || defaultConfig.primary_color,
        set: (value) => {
          config.primary_color = value;
          if (window.elementSdk) {
            window.elementSdk.setConfig({ primary_color: value });
          }
        }
      },
      {
        get: () => config.secondary_color || defaultConfig.secondary_color,
        set: (value) => {
          config.secondary_color = value;
          if (window.elementSdk) {
            window.elementSdk.setConfig({ secondary_color: value });
          }
        }
      }
    ],
    borderables: [],
    fontEditable: undefined,
    fontSizeable: undefined
  };
}

// Edit panel values mapping
function mapToEditPanelValues(config) {
  return new Map([
    ["main_headline", config.main_headline || defaultConfig.main_headline],
    ["module_a_title", config.module_a_title || defaultConfig.module_a_title],
    ["module_b_title", config.module_b_title || defaultConfig.module_b_title],
    ["intensive_1_title", config.intensive_1_title || defaultConfig.intensive_1_title],
    ["intensive_2_title", config.intensive_2_title || defaultConfig.intensive_2_title]
  ]);
}

// Initialize SDK if available
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities,
    mapToEditPanelValues
  });
}
