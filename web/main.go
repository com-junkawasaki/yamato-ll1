//go:build js && wasm

package main

import (
	"fmt"
	"strings"
	"syscall/js"
	
	"github.com/junkawasaki/yamato-ll1/internal/lexer"
	"github.com/junkawasaki/yamato-ll1/internal/parser"
)

func main() {
	c := make(chan struct{}, 0)
	js.Global().Set("checkGrammar", js.FuncOf(checkGrammar))
	<-c
}

func checkGrammar(this js.Value, args []js.Value) interface{} {
	if len(args) == 0 {
		return "Error: No input provided"
	}
	input := args[0].String()

	l := lexer.New(input)
	p := parser.New(l)
	sentence := p.ParseSentence()

	if len(p.Errors()) != 0 {
		return fmt.Sprintf("以下のエラーが見つかりました:\n%s", strings.Join(p.Errors(), "\n"))
	}

	return fmt.Sprintf("文法的に正しいようです。\n解析結果:\n%s", sentence.String())
} 