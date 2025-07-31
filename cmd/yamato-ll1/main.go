package main

import (
	"fmt"
	"io"
	"os"
	"io/ioutil"

	"github.com/junkawasaki/yamato-ll1/internal/lexer"
	"github.com/junkawasaki/yamato-ll1/internal/parser"
)

func main() {
	// REPLの代わりにファイルを読み込んで実行
	filePath := "sample/readme.acj"
	content, err := ioutil.ReadFile(filePath)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error reading file %s: %s\n", filePath, err)
		os.Exit(1)
	}

	l := lexer.New(string(content))
	p := parser.New(l)

	sentence := p.ParseSentence()
	if len(p.Errors()) != 0 {
		printParserErrors(os.Stdout, p.Errors())
		return
	}

	fmt.Println("Parse successful!")
	fmt.Println(sentence.String())
}

// 元のstart関数は一旦使わないのでコメントアウト、もしくは削除
/*
func start(in io.Reader, out io.Writer) {
	scanner := bufio.NewScanner(in)

	for {
		fmt.Fprint(out, ">> ")
		scanned := scanner.Scan()
		if !scanned {
			return
		}

		line := scanner.Text()
		l := lexer.New(line)
		p := parser.New(l)

		sentence := p.ParseSentence()
		if len(p.Errors()) != 0 {
			printParserErrors(out, p.Errors())
			continue
		}

		io.WriteString(out, sentence.String()+"\n")
	}
}
*/

func printParserErrors(out io.Writer, errors []string) {
	io.WriteString(out, " parser errors:\n")
	for _, msg := range errors {
		io.WriteString(out, "\t"+msg+"\n")
	}
}
