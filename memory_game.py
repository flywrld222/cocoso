import random
import time
import os

class MemoryGame:
    def __init__(self, grid_size=4):
        """Initialize the memory game"""
        self.grid_size = grid_size
        self.total_pairs = (grid_size * grid_size) // 2
        self.cards = self.create_cards()
        self.board = [0] * (grid_size * grid_size)
        self.revealed = [False] * (grid_size * grid_size)
        self.matched = [False] * (grid_size * grid_size)
        self.moves = 0
        self.matches = 0
        
    def create_cards(self):
        """Create pairs of cards"""
        symbols = ['🌟', '🎨', '🎭', '🎪', '🎸', '🎮', '🎯', '🎲']
        cards = symbols[:self.total_pairs] * 2
        random.shuffle(cards)
        return cards
    
    def display_board(self):
        """Display the current game board"""
        os.system('clear' if os.name == 'posix' else 'cls')
        print("\n" + "="*40)
        print("          메모리 게임")
        print("="*40)
        print(f"움직임: {self.moves} | 매칭된 쌍: {self.matches}/{self.total_pairs}\n")
        
        for i in range(self.grid_size):
            for j in range(self.grid_size):
                idx = i * self.grid_size + j
                if self.matched[idx]:
                    print(f"  {self.cards[idx]}  ", end="")
                elif self.revealed[idx]:
                    print(f"  {self.cards[idx]}  ", end="")
                else:
                    print(f"  [{idx+1:2d}]", end="")
            print()
        print()
    
    def play(self):
        """Main game loop"""
        while self.matches < self.total_pairs:
            self.display_board()
            
            try:
                first = int(input("첫 번째 카드를 선택하세요 (1-{}): ".format(self.grid_size * self.grid_size))) - 1
                if first < 0 or first >= self.grid_size * self.grid_size or self.matched[first]:
                    print("유효하지 않은 선택입니다!")
                    time.sleep(1)
                    continue
                
                self.revealed[first] = True
                self.display_board()
                
                second = int(input("두 번째 카드를 선택하세요 (1-{}): ".format(self.grid_size * self.grid_size))) - 1
                if second < 0 or second >= self.grid_size * self.grid_size or self.matched[second] or second == first:
                    print("유효하지 않은 선택입니다!")
                    self.revealed[first] = False
                    time.sleep(1)
                    continue
                
                self.revealed[second] = True
                self.moves += 1
                self.display_board()
                
                if self.cards[first] == self.cards[second]:
                    print("✓ 일치합니다!")
                    self.matched[first] = True
                    self.matched[second] = True
                    self.matches += 1
                else:
                    print("✗ 일치하지 않습니다!")
                    time.sleep(2)
                    self.revealed[first] = False
                    self.revealed[second] = False
                
                time.sleep(1)
            
            except ValueError:
                print("숫자를 입력하세요!")
                time.sleep(1)
        
        self.display_board()
        print(f"🎉 축하합니다! {self.moves}번의 움직임으로 게임을 완료했습니다!")

def main():
    print("메모리 게임에 오신 것을 환영합니다!")
    print("숫자를 입력하여 카드를 선택하세요.")
    print("같은 쌍의 카드를 모두 찾으면 승리합니다!\n")
    
    try:
        size = int(input("격자 크기를 선택하세요 (2-4, 기본값: 4): ") or "4")
        if size < 2 or size > 4:
            size = 4
    except ValueError:
        size = 4
    
    game = MemoryGame(size)
    game.play()

if __name__ == "__main__":
    main()
