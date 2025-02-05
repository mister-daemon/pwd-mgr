const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

document.addEventListener("DOMContentLoaded", () => {
    // Only draw lines on desktop view
    function drawConnectingLines() {
      if (window.innerWidth >= 992) {
        const diagramContainer = document.querySelector(".diagram-container")
        const centerLogo = document.querySelector(".center-logo")
        const featureCards = document.querySelectorAll(".feature-card")
  
        // Create SVG element for lines
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
        svg.style.position = "absolute"
        svg.style.top = "0"
        svg.style.left = "0"
        svg.style.width = "100%"
        svg.style.height = "100%"
        svg.style.pointerEvents = "none"
  
        const centerX = centerLogo.offsetLeft + centerLogo.offsetWidth / 2
        const centerY = centerLogo.offsetTop + centerLogo.offsetHeight / 2
  
        // Draw lines from center to each card
        featureCards.forEach((card) => {
          const cardX = card.offsetLeft + card.offsetWidth / 2
          const cardY = card.offsetTop + card.offsetHeight / 2
  
          const line = document.createElementNS("http://www.w3.org/2000/svg", "path")
          line.setAttribute("d", `M${centerX},${centerY} L${cardX},${cardY}`)
          line.setAttribute("stroke", "#6C5CE7")
          line.setAttribute("stroke-width", "2")
          line.setAttribute("stroke-dasharray", "4 4")
          line.setAttribute("fill", "none")
  
          svg.appendChild(line)
        })
  
        diagramContainer.appendChild(svg)
      }
    }
  
    drawConnectingLines()
    window.addEventListener("resize", () => {
      // Remove existing SVG
      const existingSvg = document.querySelector(".diagram-container svg")
      if (existingSvg) {
        existingSvg.remove()
      }
      drawConnectingLines()
    })
  })
  
  // Add smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      })
    })
  })
  
  