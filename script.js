document.addEventListener("DOMContentLoaded", function () {
	const toggle = document.querySelector('input[type=checkbox]');
	const inputGold = document.getElementById('input-gold');
	const inputUSD = document.getElementById('input-usd');
	const convertGoldBtn = document.getElementById('convert-gold');
	const convertUSDBtn = document.getElementById('convert-usd');
	const USDOutput = document.getElementById('usd-output');
	const goldOutput = document.getElementById('gold-output');
	const liveModeLabel = document.getElementById('live-mode-label');
	const liveMode = localStorage.getItem('live-mode') === 'true';
	toggle.checked = liveMode;
	document.body.addEventListener("keypress", function (e) {
		if (e.key.toString().toLowerCase() === "e" || e.key === "." || e.key === "+") {
			if (e.target.type === "number") {
				e.preventDefault();
			}
		}
	});
	toggle.addEventListener('change', function () {
		localStorage.setItem('live-mode', toggle.checked);
		handleLiveMode(toggle.checked);
	});
	if (inputGold) {
		inputGold.addEventListener('input', function () {
			if (localStorage.getItem('live-mode') === 'true') {
				console.log('Live mode is on. Performing gold to USD conversion...');
                USDOutput.innerText = "$" + convertGoldToUSD(this.value);
			}
		});
	}
	if (inputUSD) {
		inputUSD.addEventListener('input', function () {
			if (localStorage.getItem('live-mode') === 'true') {
                goldOutput.innerText = convertUSDToGold(this.value) + " Gold";
			}
		});
	}
	if (convertGoldBtn) {
		convertGoldBtn.addEventListener('click', function () {
			USDOutput.innerText = "$" + convertGoldToUSD(inputGold.value);
		});
	}
	if (convertUSDBtn) {
		convertUSDBtn.addEventListener('click', function () {
			goldOutput.innerText = convertUSDToGold(inputUSD.value) + " Gold";
		});
	}
	function handleLiveMode(isLive) {
		if (isLive) {
			liveModeLabel.innerText = 'Live Mode ON';
		}
		else {
			liveModeLabel.innerText = 'Live Mode OFF';
		}
	}
	handleLiveMode(liveMode);
	function convertGoldToUSD(inputValue) {
	    if (inputValue === '') {
            return 0
	    }
	    else {
            const tiers = [{
                usd: 1.99,
                gold: 1900
            }, {
                usd: 4.99,
                gold: 4700
            }, {
                usd: 9.99,
                gold: 9500
            }, {
                usd: 19.99,
                gold: 20000
            }, {
                usd: 49.99,
                gold: 45000
            }, {
                usd: 99.99,
                gold: 120000
            }, ];
            const smallestTier = tiers[0];
            const largestTier = tiers[tiers.length - 1];
            if (inputValue <= 0) {
		        return 0;
	        }
	        if (inputValue < smallestTier.gold) {
                const USDToGoldRatio = smallestTier.usd / smallestTier.gold;
                return (inputValue * USDToGoldRatio).toFixed(2);
            }
            if (inputValue > largestTier.gold) {
                const USDToGoldRatio = largestTier.usd / largestTier.gold;
                return (inputValue * USDToGoldRatio).toFixed(2);
            }
            for (let i = tiers.length - 1; i >= 0; i--) {
                if (inputValue >= tiers[i].gold) {
                    const usdToGoldRatio = tiers[i].usd / tiers[i].gold;
                    return (inputValue * usdToGoldRatio).toFixed(2);
                }
            }
        }
	}
	function convertUSDToGold(inputValue) {
	    if (inputValue === '') {
            return 0
	    }
	    else {
            const tiers = [{
                usd: 1.99,
                gold: 1900
            }, {
                usd: 4.99,
                gold: 4700
            }, {
                usd: 9.99,
                gold: 9500
            }, {
                usd: 19.99,
                gold: 20000
            }, {
                usd: 49.99,
                gold: 45000
            }, {
                usd: 99.99,
                gold: 120000
            }, ];
            const smallestTier = tiers[0];
            const largestTier = tiers[tiers.length - 1];
            if (inputValue <= 0) {
		        return 0;
	        }
	        if (inputValue < smallestTier.usd) {
                const goldPerUSD = smallestTier.gold / smallestTier.usd;
                return Math.round(inputValue * goldPerUSD);
            }
            if (inputValue > largestTier.usd) {
                const goldPerUSD = largestTier.gold / largestTier.usd;
                return Math.round(inputValue * goldPerUSD);
            }
            for (let i = tiers.length - 1; i >= 0; i--) {
                if (inputValue >= tiers[i].usd) {
                    const multiplier = inputValue / tiers[i].usd;
                    return Math.round(tiers[i].gold * multiplier);
                }
            }
	    }
	}
});