TITLE Intern Error-Corrector    (Proj6_carlesic.asm)

; Description: Program takes in user input for a file name containing temperature measurements. The file will be opened and 
;              read. If there are errors in opening or reading the file, an error message will be shown. If no errors, the  
;              temperatures will be printed in reverse order. 

INCLUDE Irvine32.inc

;---------------------------------------------------------------------------------
; mGetString
;
; Prints the promt to enter a file name, then reads the input into a buffer.
;
; preconditions: promptString is valid and userInput is at max inputLength bytes 
;                long
; postconditions: prompt is printed, userInput is a string provided by the user,
;                 and numBytesRead holds the count of the string characters
; receives: promptString (input, reference) - address of promptFile string
;           userInput (output, reference) - address of user input fileName
;           inputLength (input, value) - max buffer length MAX_FILENAME
;           numBytesRead (output, value) - number of char of fileName 
;                                           (bytesTyped)
; returns: none
;---------------------------------------------------------------------------------
mGetString  MACRO   promptString, userInput, inputLength, numBytesRead
    PUSH    EDX
    PUSH    ECX

    mDisplayString promptString
    MOV     EDX, userInput
    MOV     ECX, inputLength
    CALL    ReadString
    MOV     numBytesRead, EAX

    POP     ECX
    POP     EDX  
ENDM

;---------------------------------------------------------------------------------
; mDisplayString
;
; Prints a string.
;
; preconditions: strOffset is a valid string
; postconditions: string is printed 
; receives: strOffset (input, reference) - address of the string
; returns: none 
;---------------------------------------------------------------------------------
mDisplayString  MACRO   strOffset
    PUSH    EDX
    MOV     EDX, strOffset
    CALL    WriteString
    POP     EDX
ENDM

;---------------------------------------------------------------------------------
; mDisplayChar
;
; Prints an ASCII character, provided as an immediate, constant, or register.
;
; preconditions: inputChar is a valid
; postconditions: the ASCII character is printed 
; receives: inputChar (input; immediate/constant/register) - char to print
; returns: none
;---------------------------------------------------------------------------------
mDisplayChar    MACRO   inputChar
    PUSH    EAX
    MOV     AL, inputChar
    CALL    WriteChar
    POP     EAX
ENDM


; Constants
    TEMPS_PER_DAY   = 24
    DELIMITER       = ','
    MAX_FILENAME    = 50
    BUFFER_SIZE     = 5000

.data

; Intro, description, and closing
    intro           BYTE    "Welcome to the intern error-corrector!             by Catherine Carlesimo", 13,10,0
    description1    BYTE    13,10,"The file must be ASCII-formatted.",13,10
    description2    BYTE    "I'll then reverse the ordering and provide the corrected temperature ordering as a printout!",13,10
    promptFile      BYTE    "Enter the name of the file to be read: ",0
    correctedMsg    BYTE    "Here's the corrected temperature order!",13,10,0
    closing         BYTE    13,10,"Hope that helps resolve the issue, goodbye!", 0
    openError       BYTE    "Error: Could not open file.", 13,10,0
    readError       BYTE    "Error: Could not read file.",13,10,0


; Variables
    tempArray       SDWORD  TEMPS_PER_DAY DUP(?)
    fileName        BYTE    (MAX_FILENAME + 1) DUP(?)
    fileBuffer      BYTE    BUFFER_SIZE DUP(?)
    bytesRead       DWORD   ?
    fileHandle      DWORD   ?
    bytesTyped      DWORD   ?


.code
main PROC
    ; Introduction
    mDisplayString OFFSET intro
    CALL    Crlf

    ; Getting file from user
    mGetString OFFSET promptFile, OFFSET fileName, MAX_FILENAME, bytesTyped
    CALL    Crlf

    ; Open the file
    MOV     EDX, OFFSET fileName
    CALL    OpenInputFile
    MOV     fileHandle, EAX

    ; Check if file can be opened
    CMP     EAX, INVALID_HANDLE_VALUE
    JE      _openError

    ; Read from the file into buffer
    MOV     EAX, fileHandle
    MOV     EDX, OFFSET fileBuffer
    MOV     ECX, BUFFER_SIZE - 1
    CALL    ReadFromFile

    ; Check if file can be read
    JC      _readError
    MOV     [bytesRead], EAX
    MOV     fileBuffer[EAX], 0

    ; Parse first line of readings
    PUSH    OFFSET tempArray
    PUSH    OFFSET fileBuffer
    CALL    ParseTempsFromString

    ; Print corrected (reversed) order of readings
    mDisplayString OFFSET correctedMsg
    
    PUSH    OFFSET tempArray
    CALL    WriteTempsReverse

    ; Close file
    MOV     EAX, fileHandle
    CALL    CloseFile

    ; Closing message
    CALL    Crlf
    mDisplayString OFFSET closing
    CALL    Crlf
    JMP     _endMain
 
_openError:
    mDisplayString OFFSET openError
    JMP     _endMain
 
_readError:
    MOV     EAX, fileHandle
    CALL    CloseFile
    mDisplayString OFFSET readError
 
_endMain:
	Invoke  ExitProcess,0	        ; exit to operating system
main ENDP


;---------------------------------------------------------------------------------
; ParseTempsFromString
;
; Procedure parses through each value/element from the fileBuffer, converts from 
; string-formatted signed ASCII-format integers to their numeric SDWORd value. 
; Each value/temperature should be separated via a DELIMITER. Stores the 
; results in tempArray.
;
; preconditions: fileBuffer contains TEMPS_PER_DAY number of positive or negative
;                ASCII-format integers string-formatted (seperated by a DELIMITER, 
;                last value of each line has a DELIMITER after it, tempArray has 
;                space for TEMPS_PER_DAY SDWORD elements
; postconditions: tempArray has number TEMPS_PER_DAY temperatures in their numeric 
;                 values
; receives: [EBP + 12]	= PUSH    OFFSET tempArray (output, reference)
;		    [EBP + 8]	= PUSH    OFFSET fileBuffer (input, reference)
; returns: none (tempArray modified)
;---------------------------------------------------------------------------------
ParseTempsFromString PROC
    PUSH    EBP
    MOV     EBP, ESP
    PUSH    ESI
    PUSH    EDI
    PUSH    ECX
    PUSH    EBX
    PUSH    EDX
    PUSH    EAX

    MOV     ESI, [EBP + 8]          ; ESI = next char to read
    MOV     EDI, [EBP + 12]         ; EDI = next SDWORD spot
    CLD                             ; clear direction flag

    MOV     ECX, TEMPS_PER_DAY  

_parseLoop:
    XOR     EBX, EBX           
    XOR     EDX, EDX                ; EDX = 1 negative, = 0 positive

    LODSB
    CMP     AL, '+'                 ; AL is 1st char of value
    JNE     _checkNeg
    LODSB                           ; removes '+' and grabs next value
    JMP     _numLoop

_checkNeg:
    CMP     AL, '-'
    JNE     _numLoop
    MOV     EDX, 1                  ; value is negative
    LODSB                           ; removes '-' and grabs next value

_numLoop:
    CMP     AL, DELIMITER           ; is the next value ',' = value complete
    JE      _nextNum

    SUB     AL, '0'                 ; converst ASCII char to numeric value
    MOVZX   EAX, AL                 ; zero extends to 32 bit EAX register
    IMUL    EBX, EBX, 10            ; shifts parsed digits left - makes room for new value
    ADD     EBX, EAX                ; adds new value
    LODSB                           ; grabs next value
    JMP     _numLoop

_nextNum:
    CMP     EDX, 1                  ; is number negative?
    JNE     _storeTemp
    NEG     EBX                     ; adds negative sign

_storeTemp:
    MOV     EAX, EBX
    STOSD                           ; [EDI] = EAX, EDI += 4

    LOOP    _parseLoop

    POP     EAX
    POP     EDX
    POP     EBX
    POP     ECX
    POP     EDI
    POP     ESI
    POP     EBP
    RET 8
ParseTempsFromString ENDP


;---------------------------------------------------------------------------------
; WriteTempsReverse
;
; Procedure prints the values in tempArray in reverse order. Utilizes WriteInt to 
; display the temperature and mDisplayChar macro to display the corresponding 
; sign and the DELIMITER char following each temperature.
;
; preconditions: tempArray contains at minimum number TEMPS_PER_DAY SDWORD elements
; postconditions: values in tempArray are printed in reverse order with each
;                 element followed by a DELIMITER
; receives: [EBP + 8]	= PUSH	OFFSET tempArray
; returns: none (displays temps in reverse order)
;---------------------------------------------------------------------------------
WriteTempsReverse PROC
    PUSH	EBP
	MOV		EBP, ESP
    PUSH    EDI
    PUSH    ECX
    PUSH    EAX
    PUSH    EBX
    PUSH    EDX

    MOV     EDI, [EBP + 8]
    ADD     EDI, (TEMPS_PER_DAY - 1) * TYPE SDWORD      ; EDI = last element
    MOV     ECX, TEMPS_PER_DAY

_printLoop:
    MOV     EAX, [EDI]              ; getting element
    
    PUSH    EDI
    PUSH    ECX                     ; preserving EDI and ECX for loop
    CALL    WriteInt
    POP     ECX
    POP     EDI

    mDisplayChar DELIMITER

    SUB     EDI, TYPE SDWORD        ; move to next element going backwards
    LOOP    _printLoop

    POP     EDX
    POP     EBX
    POP     EAX
    POP     ECX
    POP     EDI
    POP     EBP
    RET 4
WriteTempsReverse ENDP


END main

