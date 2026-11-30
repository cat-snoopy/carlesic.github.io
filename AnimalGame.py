# Description: Creates an animal themed game using various classes. The classes interact with one another
# to keep track of game pieces, the two player color (Tangerine and Amethyst) turns, movement of pieces,
# the game board, and the state of the game. Game pieces are initialized as (2) Pika, (2) Wombat,
# (2) Trilobite, and (1) Beluga. Tangerine begins first and to win the game, one must capture
# the opponent's Beluga piece.

class Piece:
    """
    Superclass that initializes the players and determines if the path for a sliding piece is clear
    to the target square.
    """
    def __init__(self, player_color):
        self._player_color = player_color

    def get_player_color(self):
        return self._player_color

    def sliding_pathway(self, current_square, target_square, direction, board):
        """
        Function that takes in the specific piece's current position on the board and the target
        position. Determines if there is a clear path for movement excluding the target position.
        If clear, will return True. If not clear, will return False.
        """
        if direction == 'orthogonal':
            change_row = abs(target_square[0] - current_square[0])
            change_col = abs(target_square[1] - current_square[1])

            # movement right, col greater
            if target_square[0] == current_square[0] and target_square[1] > current_square[1]:
                row = current_square[0]
                col = current_square[1]
                i = 1
                while i < change_col:
                    next_square = board[row][col + 1]
                    if next_square != '.':
                        return False
                    i += 1
                return True

            # movement left, col less
            if target_square[0] == current_square[0] and target_square[1] < current_square[1]:
                row = current_square[0]
                col = current_square[1]
                i = 1
                while i < change_col:
                    next_square = board[row][col - i]
                    if next_square != '.':
                        return False
                    else:
                        i += 1
                return True

            # movement up, row greater
            if target_square[1] == current_square[1] and target_square[0] > current_square[0]:
                row = current_square[0]
                col = current_square[1]
                i = 1
                while i < change_row:
                    next_square = board[row + i][col]
                    if next_square != '.':
                        return False
                    else:
                        i += 1
                return True

            # movement down, row less
            if target_square[1] == current_square[1] and target_square[0] < current_square[0]:
                row = current_square[0]
                col = current_square[1]
                i = 1
                while i < change_row:
                    next_square = board[row - i][col]
                    if next_square != '.':
                        return False
                    else:
                        i += 1
                return True

        if direction == 'diagonal':

            change_row = target_square[0] - current_square[0]

            if change_row < 0:
                row = current_square[0]
                col = current_square[1]
                # diag up left
                next_square_left = board[row - 1][col - 1]
                # diag up right
                next_square_right = board[row - 1][col + 1]
                if next_square_left != '.' or next_square_right != '.':
                    return False
                return True

            if change_row > 0:
                row = current_square[0]
                col = current_square[1]
                # diag down left
                next_square_left = board[row + 1][col - 1]
                # diag down right
                next_square_right = board[row + 1][col + 1]
                if next_square_left != '.' or next_square_right != '.':
                    return False
                return True

class Pika(Piece):
    """
    Class that inherits Piece class and determines the movement of a Pika board piece.
    Movement is orthogonal 4 sliding.
    """
    def __repr__(self):
        return f'Pika({self._player_color})'

    def movement(self, current_square, target_square, board):
        """
        Takes in the current square and target square and determines if the move is within the movement
        bounds (orthogonal and up to 4 spaces or diagonal 1 space). If within bounds, determines
        if there is an obstruction using the pathway function from Piece class. Return False if the
        movement is out of bounds or an obstruction. Returns true elsewise.
        """
        # move forward or backward horizontally more than 4
        if target_square[0] > current_square[0] + 4 or target_square[0] < current_square[0] - 4:
            return False
        # move up pr down vertically more than 4
        if target_square[1] > current_square[1] + 4 or target_square[1] < current_square[1] - 4:
            return False

        # diagonal top left
        if target_square[0] == current_square[0] - 1 and target_square[1] == current_square[1] - 1:
            return True
        # diagonal top right
        if target_square[0] == current_square[0] - 1 and target_square[1] == current_square[1] + 1:
            return True
        # diagonal bottom left
        if target_square[0] == current_square[0] + 1 and target_square[1] == current_square[1] - 1:
            return True
        # diagonal bottom right
        if target_square[0] == current_square[0] + 1 and target_square[1] == current_square[1] + 1:
            return True

        # target in same col
        if target_square[0] != current_square[0] and target_square[1] == current_square[1]:
            # checking if path is blocked
            is_valid = self.sliding_pathway(current_square, target_square, 'orthogonal', board)
            return is_valid

        # target in same row
        if target_square[0] == current_square[0] and target_square[1] != current_square[1]:
            # checking if path is blocked
            is_valid = self.sliding_pathway(current_square, target_square, 'orthogonal', board)
            return is_valid

        return False

class Trilobite(Piece):
    """
    Class that inherits Piece class and determines the movement of a Trilobite board piece.
    Movement is diagonal 2 sliding.
    """
    def __repr__(self):
        return f'Trilobite({self._player_color})'

    def movement(self, current_square, target_square, board):
        """
        Takes in the current square and target square and determines if the move is within the movement
        bounds (diagonal up to 2 spaces or orthogonal 1 space). If within bounds, then determines
        if there is an obstruction using the sliding_pathway function from Piece class. Returns False
        if the movement is out of bounds or an obstruction is found. Returns true elsewise.
        """
        # if row diagonal movement is greater than 2 in either direction
        if target_square[0] < current_square[0] - 2 or target_square[0] > current_square[0] + 2:
            return False
        # if column diagonal movement is greater than 2 in either direction
        if target_square[1] < current_square[1] - 2 or target_square[1] > current_square[1] + 2:
            return False

        # horizontal movement right 1
        if target_square[0] == current_square[0] and target_square[1] == current_square[1] + 1:
            return True
        # horizontal movement left 1
        if target_square[0] == current_square[0] and target_square[1] == current_square[1] - 1:
            return True
        # vertical movement up 1
        if target_square[0] == current_square[0] + 1 and target_square[1] == current_square[1]:
            return True
        # vertical movement down 1
        if target_square[0] == current_square[0] - 1 and target_square[1] == current_square[1]:
            return True

        # target in same col
        if target_square[0] != current_square[0] and target_square[1] == current_square[1]:
            return False
        # target in same row
        if target_square[0] == current_square[0] and target_square[1] != current_square[1]:
            return False

        # checking if path is blocked
        is_valid = self.sliding_pathway(current_square, target_square, 'diagonal', board)
        return is_valid


class Wombat(Piece):
    """
    Class that inherits Piece class and determines the movement of a Wombat board piece.
    Movement is orthogonal 1 jumping.
    """
    def __repr__(self):
        return f'Wombat({self._player_color})'

    def movement(self, current_square, target_square, board):
        """
        Takes in the current square and target square and determines if the move is within the movement
        bounds (orthogonal or diagonal 1 space). If within bounds, then determines if there is an
        obstruction using the pathway function from Piece class. Return False if the movement is out
        of bounds or an obstruction. Returns true elsewise.
        """
        # diagonal top left
        if target_square[0] == current_square[0] - 1 and target_square[1] == current_square[1] - 1:
            return True
        # diagonal top right
        if target_square[0] == current_square[0] - 1 and target_square[1] == current_square[1] + 1:
            return True
        # diagonal bottom left
        if target_square[0] == current_square[0] + 1 and target_square[1] == current_square[1] - 1:
            return True
        # diagonal bottom right
        if target_square[0] == current_square[0] + 1 and target_square[1] == current_square[1] + 1:
            return True

        # horizontal movement right 1
        if target_square[0] == current_square[0] and target_square[1] == current_square[1] + 1:
            return True
        # horizontal movement left 1
        if target_square[0] == current_square[0] and target_square[1] == current_square[1] - 1:
            return True
        # vertical movement up 1
        if target_square[0] == current_square[0] + 1 and target_square[1] == current_square[1]:
            return True
        # vertical movement down 1
        if target_square[0] == current_square[0] - 1 and target_square[1] == current_square[1]:
            return True

        return False

class Beluga(Piece):
    """
    Class that inherits Piece class and determines the movement of a Beluga board piece.
    Movement is diagonal 3 jumping.
    """
    def __repr__(self):
        return f'Beluga({self._player_color})'

    def movement(self, current_square, target_square, board):
        """
        Takes in the current square and target square and determines if the move is within the movement
        bounds (diagonal only 3 spaces or orthogonal 1 space). If within bounds, returns true. Else,
        returns False.
        """
        # horizontal movement right 1
        if target_square[0] == current_square[0] and target_square[1] == current_square[1] + 1:
            return True
        # horizontal movement left 1
        if target_square[0] == current_square[0] and target_square[1] == current_square[1] - 1:
            return True
        # vertical movement up 1
        if target_square[0] == current_square[0] + 1 and target_square[1] == current_square[1]:
            return True
        # vertical movement down 1
        if target_square[0] == current_square[0] - 1 and target_square[1] == current_square[1]:
            return True

        # diag down left
        if target_square[0] == current_square[0] - 3 and target_square[1] == current_square[1] - 3:
            return True
        # diag up right
        if target_square[0] == current_square[0] + 3 and target_square[1] == current_square[1] + 3:
            return True
        # diag down right
        if target_square[0] == current_square[0] - 3 and target_square[1] == current_square[1] + 3:
            return True
        # diag up left
        if target_square[0] == current_square[0] + 3 and target_square[1] == current_square[1] - 3:
            return True

        return False

class AnimalGame:
    """
    Class that initializes the game board, player turn, and initial game state. The methods are
    converting algebraic notation to row and columns, determining whether a move is valid, if a
    move can be completed.
    """
    def __init__(self):
        """
        Initializes the game board, _tangerine_turn as True to determine which player's turn it is, and
        the game state as UNFINISHED. The game board is initialized with empty spaces as '.' and the top
        and bottom rows with the board pieces and their corresponding player colors (Tangerine on top
        row and Amethyst bottom row).
        """
        self._game_board = [['.' for _ in range(7)] for _ in range(7)]

        pieces = [Pika, Trilobite, Wombat, Beluga, Wombat, Trilobite, Pika]

        # adding index of player color to pieces
        for col, piece in enumerate(pieces):
            self._game_board[0][col] = piece('TANGERINE')
            self._game_board[6][col] = piece('AMETHYST')

        self._tangerine_turn = True
        self._game_state = 'UNFINISHED'

    def set_tangerine_turn(self, turn):
        """
        Sets Tangerine turn as True or False. False indicated player Amethyst turn.
        """
        self._tangerine_turn = turn

    def get_game_state(self):
        return self._game_state

    def get_game_board(self):
        """
        Prints game board with each row on a new line.
        """
        for row in self._game_board:
            print(row, '\n')

    def valid_move(self, current_square, target_square, color):
        """
        Takes in the current square and the target square and determines if the movement is possible.
        Calls upon the movement function of specific piece. If the movement function returns True,
        determines if there is a friendly piece in the target square. If so, will return False.
        Else, will return True.
        """
        piece = self._game_board[current_square[0]][current_square[1]]

        can_move = piece.movement(current_square, target_square, self._game_board)

        # Path is blocked or invalid move
        if can_move is False:
            return False

        target = self._game_board[target_square[0]][target_square[1]]

        # Target spot is not empty
        if target != '.':
            # Target is friendly piece
            if target.get_player_color() == color:
                return False
            # Target is enemy piece
            else:
                return True
        # Target is empty/'.'
        return True

    def convert_algebraic_notation(self, move):
        """
        Converts the algebraic notation to a corresponding row and column notation (row,column).
        Rows converted from 1-7 to 0-6 and Column converted from a-g to 0-6.
        """
        column_num = move[0]
        row_num = move[1]

        # Row 1->0, 2->1, ..., 7->6
        row = int(row_num) - 1

        # Column a->0, b->1, ..., g->6
        col = ord(column_num) - ord('a')

        return row, col

    def make_move(self, current_square, target_square):
        """
        Determines if the inputted move can be made on the board. If the game is already won, if it is
        not the player's turn or piece, will return False. Else, will check if the move is possible.
        If so, will update the board accordingly.
        Then checks if the target location originally had the opposite player's Beluga piece to
        determine game status as won or unfinished. Finally, updates the player turn to the opposite player.
        """
        # Converting notation to row and col
        current_sq_int = self.convert_algebraic_notation(current_square)
        target_sq_int = self.convert_algebraic_notation(target_square)

        piece = self._game_board[current_sq_int[0]][current_sq_int[1]]

        # Checks if game is already won or piece doesn't exist
        if self.get_game_state() != 'UNFINISHED' or piece == '.':
            return False

        # Checking if it's Tangerine's turn and piece
        if piece.get_player_color() == 'TANGERINE' and self._tangerine_turn is True:

            valid = self.valid_move(current_sq_int, target_sq_int, 'TANGERINE')

            if valid is False:
                return False
            else:
                target = self._game_board[target_sq_int[0]][target_sq_int[1]]

                # Updates target location with piece and previous location as empty
                self._game_board[current_sq_int[0]][current_sq_int[1]] = '.'
                self._game_board[target_sq_int[0]][target_sq_int[1]] = piece

                # Checks if game is won
                if isinstance(target, Beluga):
                    if target.get_player_color() == 'AMETHYST':
                        self._game_state = 'TANGERINE_WON'

                self.set_tangerine_turn(False)
                return True

        # Checking if it's' Amethyst's turn and piece
        if piece.get_player_color() == 'AMETHYST' and self._tangerine_turn is False:

            valid = self.valid_move(current_sq_int, target_sq_int, 'AMETHYST')

            if valid is False:
                return False
            else:
                target = self._game_board[target_sq_int[0]][target_sq_int[1]]

                # Updates target location with piece and previous location as empty
                self._game_board[current_sq_int[0]][current_sq_int[1]] = '.'
                self._game_board[target_sq_int[0]][target_sq_int[1]] = piece

                # Checks if game is won
                if isinstance(target, Beluga):
                    if target.get_player_color() == 'TANGERINE':
                        self._game_state = 'AMETHYST_WON'

            self.set_tangerine_turn(True)
            return True

        else:
            return False
