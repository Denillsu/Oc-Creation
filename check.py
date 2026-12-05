import sys

def check(file):
    text = open(file, encoding='utf-8').read()
    lines = text.split('\n')
    stack = []
    pairs = {'{':'}', '[':']', '(':')'}
    rev_pairs = {'}':'{', ']':'[', ')':'('}
    in_string = False
    str_char = ''
    in_comment = False
    
    for i, line in enumerate(lines):
        j = 0
        while j < len(line):
            c = line[j]
            if in_comment:
                if c == '*' and j+1 < len(line) and line[j+1] == '/':
                    in_comment = False
                    j += 1
            elif in_string:
                if c == '\\':
                    j += 1
                elif c == str_char:
                    in_string = False
            else:
                if c == '/' and j+1 < len(line):
                    if line[j+1] == '/':
                        break
                    elif line[j+1] == '*':
                        in_comment = True
                        j += 1
                elif c in ['\'', '\"', '`']:
                    in_string = True
                    str_char = c
                elif c in pairs:
                    stack.append((c, i+1, j+1))
                elif c in rev_pairs:
                    if not stack:
                        print(f'Unmatched {c} at line {i+1} col {j+1}')
                        return
                    top = stack.pop()
                    if top[0] != rev_pairs[c]:
                        print(f'Mismatched {c} at line {i+1} col {j+1}, expected {pairs[top[0]]} to close {top[0]} at line {top[1]}')
                        return
            j += 1
            
    if stack:
        print('Unclosed', stack[-1])
    else:
        print('Braces OK')
        
check('app.js')
