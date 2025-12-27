// Initialize all cube visualizations when the page loads
document.addEventListener('DOMContentLoaded', () => {
    initializeCubes();
    loadAlgorithms();
});

let cubes = {};

function initializeCubes() {
    // Step 1: White Cross
    cubes.whiteCross = new RubiksCube('cube-white-cross');

    // Step 2: White Corners
    cubes.whiteCorners = new RubiksCube('cube-white-corners');

    // Step 3: Second Layer
    cubes.secondLeft = new RubiksCube('cube-second-left');
    cubes.secondRight = new RubiksCube('cube-second-right');

    // Step 4: Yellow Face
    cubes.yellowLine = new RubiksCube('cube-yellow-line');
    cubes.yellowHook = new RubiksCube('cube-yellow-hook');
    cubes.yellowFish = new RubiksCube('cube-yellow-fish');

    // Step 5: Final Layer
    cubes.finalPosition = new RubiksCube('cube-final-position');
    cubes.finalSolve = new RubiksCube('cube-final-solve');

    console.log('All cubes initialized successfully!');
}

function loadAlgorithms() {
    // Placeholder algorithms - these will be replaced with actual user-provided algorithms
    const algorithms = {
        // Step 1
        whiteCross: {
            text: "Awaiting your algorithm...",
            description: "Form a white cross on the top face"
        },

        // Step 2
        whiteCorners: {
            text: "Awaiting your algorithm...",
            description: "Position and orient white corners"
        },

        // Step 3
        secondLeft: {
            text: "Awaiting your algorithm...",
            description: "Insert edge piece to the left"
        },
        secondRight: {
            text: "Awaiting your algorithm...",
            description: "Insert edge piece to the right"
        },

        // Step 4
        yellowLine: {
            text: "Awaiting your algorithm...",
            description: "Line pattern on yellow face"
        },
        yellowHook: {
            text: "Awaiting your algorithm...",
            description: "L-shape (hook) pattern on yellow face"
        },
        yellowFish: {
            text: "Awaiting your algorithm...",
            description: "Fish pattern on yellow face"
        },

        // Step 5
        finalPosition: {
            text: "Awaiting your algorithm...",
            description: "Position the last layer corners"
        },
        finalSolve: {
            text: "Awaiting your algorithm...",
            description: "Orient the last layer corners"
        }
    };

    // Update DOM with algorithms
    updateAlgorithmText('algo-white-cross', algorithms.whiteCross.text);
    updateAlgorithmText('desc-white-cross', algorithms.whiteCross.description);

    updateAlgorithmText('algo-white-corners', algorithms.whiteCorners.text);
    updateAlgorithmText('desc-white-corners', algorithms.whiteCorners.description);

    updateAlgorithmText('algo-second-left', algorithms.secondLeft.text);
    updateAlgorithmText('algo-second-right', algorithms.secondRight.text);

    updateAlgorithmText('algo-yellow-line', algorithms.yellowLine.text);
    updateAlgorithmText('algo-yellow-hook', algorithms.yellowHook.text);
    updateAlgorithmText('algo-yellow-fish', algorithms.yellowFish.text);

    updateAlgorithmText('algo-final-position', algorithms.finalPosition.text);
    updateAlgorithmText('algo-final-solve', algorithms.finalSolve.text);
}

function updateAlgorithmText(elementId, text) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = text;
    }
}

// Function to update algorithms - can be called with user-provided data
function updateAlgorithms(newAlgorithms) {
    if (newAlgorithms.whiteCross) {
        updateAlgorithmText('algo-white-cross', newAlgorithms.whiteCross);
    }
    if (newAlgorithms.whiteCorners) {
        updateAlgorithmText('algo-white-corners', newAlgorithms.whiteCorners);
    }
    if (newAlgorithms.secondLeft) {
        updateAlgorithmText('algo-second-left', newAlgorithms.secondLeft);
    }
    if (newAlgorithms.secondRight) {
        updateAlgorithmText('algo-second-right', newAlgorithms.secondRight);
    }
    if (newAlgorithms.yellowLine) {
        updateAlgorithmText('algo-yellow-line', newAlgorithms.yellowLine);
    }
    if (newAlgorithms.yellowHook) {
        updateAlgorithmText('algo-yellow-hook', newAlgorithms.yellowHook);
    }
    if (newAlgorithms.yellowFish) {
        updateAlgorithmText('algo-yellow-fish', newAlgorithms.yellowFish);
    }
    if (newAlgorithms.finalPosition) {
        updateAlgorithmText('algo-final-position', newAlgorithms.finalPosition);
    }
    if (newAlgorithms.finalSolve) {
        updateAlgorithmText('algo-final-solve', newAlgorithms.finalSolve);
    }
}

// Expose updateAlgorithms globally for easy testing
window.updateAlgorithms = updateAlgorithms;
