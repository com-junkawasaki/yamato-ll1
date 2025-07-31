package lexer

import (
	"unicode"
	"unicode/utf8"
)

type Lexer struct {
	input        string
	position     int  // 現在の位置
	readPosition int  // 次の読み込み位置
	ch           rune // 現在検査中の文字
}

func New(input string) *Lexer {
	l := &Lexer{input: input}
	l.readChar()
	return l
}

func (l *Lexer) readChar() {
	if l.readPosition >= len(l.input) {
		l.ch = 0 // EOF
	} else {
		r, size := utf8.DecodeRuneInString(l.input[l.position:])
		if r == utf8.RuneError && size == 1 {
			// handle error if needed
			l.ch = 0
			return
		}

		l.ch = r
		l.position = l.readPosition
		l.readPosition += size
	}
}

func (l *Lexer) NextToken() Token {
	var tok Token

	l.skipWhitespace()

	switch l.ch {
	case '。':
		tok = newToken(PERIOD, l.ch)
	case '#':
		l.skipComment()
		return l.NextToken() // コメントをスキップした後の次のトークンを返す
	case 0:
		tok.Literal = ""
		tok.Type = EOF
	default:
		if isLetter(l.ch) {
			tok.Literal = l.readIdentifier()
			tok.Type = LookupIdent(tok.Literal)
			return tok
		}
		tok = newToken(ILLEGAL, l.ch)
	}

	l.readChar()
	return tok
}

func (l *Lexer) skipComment() {
	for l.ch != '\n' && l.ch != 0 {
		l.readChar()
	}
}

func (l *Lexer) skipWhitespace() {
	for l.ch == ' ' || l.ch == '\t' || l.ch == '\n' || l.ch == '\r' {
		l.readChar()
	}
}

func (l *Lexer) readIdentifier() string {
	position := l.position
	for isLetter(l.ch) {
		l.readChar()
	}
	// a bit hacky because readChar() advances position
	runes := []rune(l.input[position:l.position])
	if l.ch != 0 && !isWhitespace(l.ch) {
		// a bit hacky because readChar() advances position
		if l.readPosition > len(l.input) {
			runes = []rune(l.input[position:])
		} else {
			runes = []rune(l.input[position:l.readPosition])
		}
		if l.ch == '。' {
			runes = []rune(l.input[position:l.position])
		}
	}


	return string(runes)
}


func isLetter(ch rune) bool {
	// 漢字、ひらがな、カタカナを文字として扱う
	return unicode.In(ch, unicode.Han, unicode.Hiragana, unicode.Katakana)
}

func isWhitespace(ch rune) bool {
	return ch == ' ' || ch == '\t' || ch == '\n' || ch == '\r'
}


func newToken(tokenType TokenType, ch rune) Token {
	return Token{Type: tokenType, Literal: string(ch)}
}

func LookupIdent(ident string) TokenType {
	if tok, ok := keywords[ident]; ok {
		return tok
	}
	// 。がキーワードに含まれていない場合へのフォールバック
	if ident == "。" {
		return PERIOD
	}
	return NOUN // default to NOUN
}
