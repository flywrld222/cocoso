class Blackjack {
    constructor() {
        this.deck = [];
        this.playerHand = [];
        this.dealerHand = [];
        this.playerBalance = 1000;
        this.currentBet = 0;
        this.gameStatus = 'betting'; // betting, playing, finished
        this.initializeDeck();
    }

    initializeDeck() {
        const suits = ['♠', '♥', '♦', '♣'];
        const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
        
        this.deck = [];
        for (let suit of suits) {
            for (let rank of ranks) {
                this.deck.push({ rank, suit });
            }
        }
        this.shuffleDeck();
    }

    shuffleDeck() {
        for (let i = this.deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
        }
    }

    drawCard() {
        if (this.deck.length < 10) {
            this.initializeDeck();
        }
        return this.deck.pop();
    }

    getCardValue(card) {
        if (card.rank === 'A') return 11;
        if (['J', 'Q', 'K'].includes(card.rank)) return 10;
        return parseInt(card.rank);
    }

    calculateHandValue(hand) {
        let value = 0;
        let aces = 0;

        for (let card of hand) {
            value += this.getCardValue(card);
            if (card.rank === 'A') aces++;
        }

        while (value > 21 && aces > 0) {
            value -= 10;
            aces--;
        }

        return value;
    }

    formatCard(card) {
        return `${card.rank}${card.suit}`;
    }

    displayHands(hideDealer = false) {
        console.log('\n=== 블랙잭 게임 ===\n');
        
        console.log('딜러의 카드:');
        if (hideDealer) {
            console.log(`  ${this.formatCard(this.dealerHand[0])} [?]`);
            console.log(`  값: ?`);
        } else {
            console.log(`  ${this.dealerHand.map(card => this.formatCard(card)).join(' ')}`);
            console.log(`  값: ${this.calculateHandValue(this.dealerHand)}`);
        }

        console.log('\n당신의 카드:');
        console.log(`  ${this.playerHand.map(card => this.formatCard(card)).join(' ')}`);
        console.log(`  값: ${this.calculateHandValue(this.playerHand)}`);
    }

    startGame(bet) {
        if (bet <= 0 || bet > this.playerBalance) {
            console.log('유효하지 않은 베팅 금액입니다!');
            return false;
        }

        this.currentBet = bet;
        this.playerBalance -= bet;
        this.playerHand = [this.drawCard(), this.drawCard()];
        this.dealerHand = [this.drawCard(), this.drawCard()];
        this.gameStatus = 'playing';

        this.displayHands(true);

        // 플레이어가 블랙잭을 받았나?
        if (this.calculateHandValue(this.playerHand) === 21) {
            console.log('\n🎉 블랙잭! 당신이 이겼습니다!');
            this.playerBalance += this.currentBet * 2.5;
            this.gameStatus = 'finished';
            return true;
        }

        // 딜러가 블랙잭을 받았나?
        if (this.calculateHandValue(this.dealerHand) === 21) {
            console.log('\n딜러가 블랙잭을 받았습니다!');
            this.gameStatus = 'finished';
            return true;
        }

        return true;
    }

    playerHit() {
        if (this.gameStatus !== 'playing') return false;

        this.playerHand.push(this.drawCard());
        this.displayHands(true);

        const value = this.calculateHandValue(this.playerHand);
        if (value > 21) {
            console.log('\n💥 버스트! 당신이 졌습니다!');
            this.gameStatus = 'finished';
            return false;
        }

        return true;
    }

    playerStand() {
        if (this.gameStatus !== 'playing') return false;

        this.gameStatus = 'finished';
        this.dealerTurn();
        return true;
    }

    dealerTurn() {
        console.log('\n딜러의 차례입니다...\n');

        while (this.calculateHandValue(this.dealerHand) < 17) {
            this.dealerHand.push(this.drawCard());
        }

        this.displayHands(false);
        this.determineWinner();
    }

    determineWinner() {
        const playerValue = this.calculateHandValue(this.playerHand);
        const dealerValue = this.calculateHandValue(this.dealerHand);

        console.log('\n--- 결과 ---');

        if (dealerValue > 21) {
            console.log('딜러가 버스트했습니다! 당신이 이겼습니다! 🎉');
            this.playerBalance += this.currentBet * 2;
        } else if (playerValue > dealerValue) {
            console.log('당신이 이겼습니다! 🎉');
            this.playerBalance += this.currentBet * 2;
        } else if (playerValue === dealerValue) {
            console.log('무승부입니다! 🤝');
            this.playerBalance += this.currentBet;
        } else {
            console.log('딜러가 이겼습니다! 💔');
        }

        console.log(`\n현재 잔금: $${this.playerBalance}`);
    }

    getStatus() {
        return {
            balance: this.playerBalance,
            gameStatus: this.gameStatus,
            playerValue: this.calculateHandValue(this.playerHand),
            dealerValue: this.calculateHandValue(this.dealerHand)
        };
    }
}

// 게임 실행 예제
function playBlackjack() {
    const game = new Blackjack();
    console.log('블랙잭 게임에 오신 것을 환영합니다!');
    console.log(`초기 잔금: $${game.playerBalance}\n`);

    // 예제: 100달러 베팅
    if (game.startGame(100)) {
        // 플레이어 액션
        game.playerHit();  // 히트
        // game.playerStand();  // 스탠드
    }
}

// 모듈로 내보내기 (Node.js 환경에서 사용)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Blackjack;
}

// 브라우저 환경에서 테스트
// playBlackjack();
