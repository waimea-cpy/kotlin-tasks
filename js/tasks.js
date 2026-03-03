// ─── DATA ────────────────────────────────────────────────────────────────────

const SECTIONS = [
  { id:'vars',      icon:'&#128230;', label:'Variables &amp; Output',    desc:'Storing values in variables and printing them — no user input yet.' },
  { id:'input',     icon:'&#9000;',   label:'User Input',                desc:'Reading from the user with <code>readln()</code>.' },
  { id:'branch',    icon:'&#128256;', label:'Branching',                 desc:'Making decisions with <code>if</code>, <code>else if</code>, and <code>when</code>.' },
  { id:'loops',     icon:'&#128260;', label:'Loops',                     desc:'Repeating things with <code>for</code>, <code>while</code>, and <code>repeat</code>.' },
  { id:'lists',     icon:'&#128203;', label:'Lists',                     desc:'Storing and working with collections of data.' },
  { id:'combined',  icon:'&#127942;', label:'Putting It Together',       desc:'Multi-concept challenges that combine everything you know.' },
];

// diff: 1=very easy  2=easy  3=medium  4=spicy
// type: build / fix / finish
// body: { steps?, code?, io, hint?, stretch?, desc?, callout? }

const TASKS = [

// ── VARIABLES & OUTPUT ────────────────────────────────────────────────────────
{ id:1, sec:'vars', type:'build', diff:1, emoji:'&#128075;', title:'Say Hello to Yourself',
  body:{
    steps:['Create a variable called <code>name</code> and store your first name in it.',
           'Create a variable called <code>age</code> and store your age.',
           'Print: <strong>Hello, my name is Sam and I am 17 years old.</strong> — but with your own values.'],
    io:[{t:'out',s:'Hello, my name is Sam and I am 17 years old.'}],
    hint:'Use <code>val name = "Sam"</code> and <code>val age = 17</code>. Then use a string template: <code>println("Hello, my name is $name...")</code>',
  }
},
{ id:2, sec:'vars', type:'build', diff:1, emoji:'&#127918;', title:'Favourite Things',
  body:{
    steps:['Create three variables: <code>favouriteFood</code>, <code>favouriteGame</code>, and <code>favouriteNumber</code>.',
           'Set them to your own answers.',
           'Print all three on separate lines, as shown below.'],
    io:[{t:'out',s:'My favourite food is pizza.\nMy favourite game is Minecraft.\nMy lucky number is 7.'}],
    stretch:'Think about which variables should be <code>val</code> (won\'t change) and which should be <code>var</code> (might change). Does it matter here?',
  }
},
{ id:3, sec:'vars', type:'build', diff:1, emoji:'&#9878;', title:'Simple Maths',
  body:{
    steps:['Create two variables: <code>a = 12</code> and <code>b = 5</code>.',
           'Print the result of adding, subtracting, and multiplying them.',
           'Also print the <strong>remainder</strong> when <code>a</code> is divided by <code>b</code> (the <code>%</code> operator).'],
    io:[{t:'out',s:'12 + 5 = 17\n12 - 5 = 7\n12 * 5 = 60\n12 % 5 = 2'}],
    hint:'You can put calculations right inside a string template: <code>println("12 + 5 = ${a + b}")</code>',
  }
},
{ id:4, sec:'vars', type:'build', diff:2, emoji:'&#128267;', title:'Swap Two Variables',
  body:{
    steps:['Start with <code>var x = "hello"</code> and <code>var y = "world"</code>.',
           'Print both before the swap.',
           'Swap their values (so x becomes "world" and y becomes "hello").',
           'Print both again after the swap.'],
    io:[{t:'out',s:'Before: x = hello, y = world\nAfter:  x = world, y = hello'}],
    hint:'You need a third temporary variable to hold one value while you move the other. Try <code>val temp = x</code> first.',
    stretch:'In Kotlin you can also swap in one line: <code>x = y.also { y = x }</code>. Can you work out what that does?',
  }
},

// ── USER INPUT ────────────────────────────────────────────────────────────────
{ id:5, sec:'input', type:'build', diff:1, emoji:'&#128075;', title:'Personal Greeter',
  body:{
    callout:'<strong>readln() quick reference</strong><br>&#160;&#160;<code>val name = readln()</code> — reads a line of text as a String.<br>&#160;&#160;<code>val age = readln().toInt()</code> — reads and converts to Int.<br>&#160;&#160;<code>val price = readln().toDouble()</code> — reads and converts to Double.<br>Always <code>print()</code> a prompt first so the user knows what to type.',
    steps:['Print <strong>"What is your name?"</strong> then read the answer.',
           'Print <strong>"What is your favourite number?"</strong> then read it as an Int.',
           'Print a greeting using both, and also print the favourite number doubled.'],
    io:[{t:'p',s:'What is your name?'},{t:'u',s:'Jordan'},{t:'p',s:'What is your favourite number?'},{t:'u',s:'7'},{t:'out',s:"Hey Jordan! Your favourite number is 7, and doubled that's 14."}],
  }
},
{ id:6, sec:'input', type:'build', diff:1, emoji:'&#128176;', title:'Tip Calculator',
  body:{
    steps:['Ask for the bill amount and read it as a <code>Double</code>.',
           'Calculate 10%, 15%, and 20% tips.',
           'Print all three, rounded to 2 decimal places.'],
    io:[{t:'p',s:'Enter the bill amount: \xA3'},{t:'u',s:'46.50'},{t:'out',s:'10% tip: \xA34.65\n15% tip: \xA36.98\n20% tip: \xA39.30'}],
    hint:'Use <code>String.format("%.2f", value)</code> to round a Double to 2 decimal places.',
    stretch:'Ask the user which tip percentage they want to leave, then print the grand total (bill + tip).',
  }
},
{ id:7, sec:'input', type:'build', diff:1, emoji:'&#128198;', title:'Age in Days',
  body:{
    steps:['Ask for the user\'s age in years and read it as an Int.',
           'Calculate approximately how many days, hours, and minutes they\'ve been alive.',
           'Print all three.'],
    io:[{t:'p',s:'How old are you?'},{t:'u',s:'17'},{t:'out',s:'You are approximately:\n  6205 days old\n  148920 hours old\n  8935200 minutes old'}],
    stretch:'Ask for their birth year instead of their age. Use the current year (2026) to calculate their age first.',
  }
},

// ── BRANCHING ─────────────────────────────────────────────────────────────────
{ id:8, sec:'branch', type:'build', diff:1, emoji:'&#9731;', title:'Is It Cold?',
  body:{
    steps:['Create a variable <code>temperature</code> and set it to any number.',
           'If it\'s below 10, print <strong>"Brrr, it\'s cold!"</strong>',
           'Otherwise print <strong>"Not too bad outside."</strong>'],
    io:[{t:'out',s:'Brrr, it\'s cold!  (example: temperature = 4)'}],
    stretch:'Try three options: cold (below 10), warm (10–25), hot (above 25). Use <code>else if</code>.',
  }
},
{ id:9, sec:'branch', type:'build', diff:1, emoji:'&#9654;&#65039;', title:'Odd or Even?',
  body:{
    steps:['Create a variable <code>number</code> and give it a value.',
           'Print whether it is <strong>odd</strong> or <strong>even</strong>.'],
    io:[{t:'out',s:'7 is odd.'}],
    hint:'A number is even if <code>number % 2 == 0</code>. The <code>%</code> operator gives the remainder after division.',
  }
},
{ id:10, sec:'branch', type:'build', diff:1, emoji:'&#127381;', title:'Traffic Light',
  body:{
    steps:['Create a variable <code>light</code> set to <code>"red"</code>, <code>"amber"</code>, or <code>"green"</code>.',
           'Use a <code>when</code> expression to print the right instruction for each colour.'],
    io:[{t:'out',s:'red    \u2192 Stop!\namber  \u2192 Get ready...\ngreen  \u2192 Go!'}],
    hint:'<code>when (light) { "red" -> println("Stop!") ... }</code>',
    stretch:'Add an <code>else</code> branch that prints <strong>"Unknown light colour!"</strong> for any other value.',
  }
},
{ id:11, sec:'branch', type:'build', diff:1, emoji:'&#127869;', title:'Restaurant Recommender',
  body:{
    steps:['Ask what kind of food the user wants: <strong>(italian / japanese / mexican / chinese)</strong>',
           'Use a <code>when</code> to print a dish recommendation for each option.',
           'Add an <code>else</code>: <strong>"Hmm, not sure — maybe just get a kebab."</strong>'],
    io:[{t:'p',s:'What kind of food do you want? (italian / japanese / mexican / chinese)'},{t:'u',s:'japanese'},{t:'out',s:'Great choice! How about some tonkotsu ramen?'}],
    stretch:'Make it case-insensitive so "Italian" and "ITALIAN" both work. Use <code>.lowercase()</code> on the input before the <code>when</code>.',
  }
},
{ id:12, sec:'branch', type:'build', diff:2, emoji:'&#127344;', title:'Grade Calculator',
  body:{
    steps:['Ask the user for a score (0–100) and read it as an Int.',
           'Use <code>if / else if / else</code> to print the grade: A (90–100), B (75–89), C (60–74), D (50–59), F (below 50).',
           'Also print a short message for each grade.'],
    io:[{t:'p',s:'Enter your score (0-100):'},{t:'u',s:'82'},{t:'out',s:'Grade: B \u2014 Not bad at all!'}],
    hint:'You can use <code>score in 75..89</code> inside a <code>when</code> expression to match ranges cleanly.',
  }
},
{ id:13, sec:'branch', type:'build', diff:2, emoji:'&#127981;', title:'Vending Machine',
  body:{
    steps:['Print a menu: <strong>A) Crisps 80p &nbsp; B) Water 60p &nbsp; C) Chocolate \xA31.20</strong>',
           'Ask which item and read the choice. Ask how much money they\'re inserting (as a Double).',
           'If they\'ve paid enough: print the item and change. If not: print how much more they need.'],
    io:[{t:'out',s:'A) Crisps - 80p   B) Water - 60p   C) Chocolate - \xA31.20'},{t:'p',s:'Enter your choice (A/B/C):'},{t:'u',s:'C'},{t:'p',s:'Insert money (\xA3):'},{t:'u',s:'2.00'},{t:'out',s:'Here\'s your Chocolate! Change: \xA30.80'}],
  }
},
{ id:14, sec:'branch', type:'build', diff:2, emoji:'&#127922;', title:'Can I Ride?',
  body:{
    steps:['A theme park ride requires being <strong>at least 12 years old</strong> AND <strong>at least 140 cm tall</strong>.',
           'Create variables <code>age</code> and <code>height</code>.',
           'Print either <strong>"You can ride!"</strong> or <strong>"Sorry, you can\'t ride yet."</strong>'],
    io:[{t:'out',s:'Sorry, you can\'t ride yet.  (example: age=13, height=138)'}],
    hint:'Use <code>&amp;&amp;</code> to check both conditions: <code>if (age &gt;= 12 &amp;&amp; height &gt;= 140)</code>',
    stretch:'Add a message explaining <em>why</em> they can\'t ride — is it their age, height, or both?',
  }
},
{ id:15, sec:'branch', type:'fix', diff:2, emoji:'&#128027;', title:'Broken BMI Calculator',
  body:{
    desc:'This program asks for height and weight and prints a BMI category. It has <strong>four bugs</strong>. Find and fix them all.',
    code:`<span class="kw">fun</span> <span class="fn">main</span>() {
    print(<span class="str">"Enter your height in metres: "</span>)
    <span class="kw">val</span> height = <span class="bug">readln().toInt()</span>         <span class="cmt">// bug 1</span>

    print(<span class="str">"Enter your weight in kg: "</span>)
    <span class="kw">val</span> weight = readln().toDouble()

    <span class="kw">val</span> bmi = <span class="bug">weight / height</span>              <span class="cmt">// bug 2: wrong formula</span>

    println(<span class="str">"Your BMI is $bmi"</span>)

    <span class="kw">if</span> (bmi <span class="bug">=</span> <span class="num">18.5</span>) {                      <span class="cmt">// bug 3</span>
        println(<span class="str">"Underweight"</span>)
    } <span class="kw">else if</span> (bmi &lt; <span class="num">25.0</span>) {
        println(<span class="str">"Healthy weight"</span>)
    } <span class="kw">else if</span> (bmi &lt; <span class="num">30.0</span>) {
        println(<span class="str">"Overweight"</span>)
    } <span class="kw">else</span> {
        println(<span class="str">"Obese"</span>)
    }
    println(<span class="str">"Calculated for <span class="bug">$Height</span> metres"</span>)  <span class="cmt">// bug 4</span>
}`,
    hint:'BMI = weight ÷ (height × height). Height should be a <code>Double</code>. Comparison uses <code>&lt;</code> not <code>=</code>. Variable names in Kotlin are case-sensitive.',
  }
},

// ── LOOPS ─────────────────────────────────────────────────────────────────────
{ id:16, sec:'loops', type:'build', diff:1, emoji:'&#128167;', title:'Countdown',
  body:{
    steps:['Use a loop to print a countdown from <strong>10 down to 1</strong>.',
           'After the loop, print <strong>"Blast off! &#128640;"</strong>'],
    io:[{t:'out',s:'10\n9\n8\n7\n6\n5\n4\n3\n2\n1\nBlast off!'}],
    hint:'Use <code>for (i in 10 downTo 1)</code> to count downwards.',
  }
},
{ id:17, sec:'loops', type:'build', diff:1, emoji:'&#11088;', title:'Star Printer',
  body:{
    steps:['Use a loop that runs 5 times.',
           'On the first pass print 1 star, on the second 2 stars, and so on.'],
    io:[{t:'out',s:'*\n**\n***\n****\n*****'}],
    hint:'Inside your loop (where <code>i</code> goes from 1 to 5), use <code>"*".repeat(i)</code> to build the right number of stars.',
    stretch:'Make it print a triangle that goes up then back down: 1, 2, 3, 4, 5, 4, 3, 2, 1.',
  }
},
{ id:18, sec:'loops', type:'build', diff:1, emoji:'&#10133;', title:'Sum of 1 to 100',
  body:{
    steps:['Create a variable <code>total</code> starting at 0.',
           'Use a loop to add every number from 1 to 100 to <code>total</code>.',
           'Print the final total.'],
    io:[{t:'out',s:'The sum of 1 to 100 is 5050.'}],
    hint:'Use <code>var total = 0</code>, then inside your loop: <code>total += i</code>.',
    stretch:'Modify it to only add the <em>even</em> numbers. Hint: check <code>if (i % 2 == 0)</code> before adding.',
  }
},
{ id:19, sec:'loops', type:'build', diff:1, emoji:'&#128260;', title:'Repeat After Me',
  body:{
    steps:['Ask what the user wants to say and read the message.',
           'Ask how many times and read the count as an Int.',
           'Print the message that many times with a line number in front.'],
    io:[{t:'p',s:'What do you want to say?'},{t:'u',s:'Kotlin is awesome'},{t:'p',s:'How many times?'},{t:'u',s:'3'},{t:'out',s:'1: Kotlin is awesome\n2: Kotlin is awesome\n3: Kotlin is awesome'}],
    stretch:'If the number is greater than 10, print a warning first: <strong>"That\'s a lot... are you sure?"</strong> — then print it anyway.',
  }
},
{ id:20, sec:'loops', type:'fix', diff:2, emoji:'&#128027;', title:'Multiplication Table Mayhem',
  body:{
    desc:'This program should print the 7 times table from 1×7 to 10×7. Find and fix <strong>three bugs</strong>.',
    code:`<span class="kw">fun</span> <span class="fn">main</span>() {
    <span class="kw">var</span> i = <span class="num">1</span>
    <span class="kw">while</span> (i <span class="bug">&lt;</span> <span class="num">10</span>) {       <span class="cmt">// bug 1: stops too early</span>
        <span class="kw">val</span> result = <span class="bug">i + 7</span>   <span class="cmt">// bug 2: wrong operation</span>
        println(<span class="str">"$i x 7 = $result"</span>)
        <span class="bug">i = i - 1</span>            <span class="cmt">// bug 3: going the wrong way!</span>
    }
}`,
  }
},
{ id:21, sec:'loops', type:'build', diff:2, emoji:'&#127922;', title:'Keep Rolling',
  body:{
    steps:['Use a <code>while</code> loop that keeps rolling a six-sided die: <code>(1..6).random()</code>.',
           'Keep rolling until you get a <strong>6</strong>, printing each roll.',
           'When you roll a 6, print how many rolls it took.'],
    io:[{t:'out',s:'Rolled: 3\nRolled: 1\nRolled: 5\nRolled: 6\nGot a 6 after 4 rolls!'}],
    hint:'Use <code>var roll = 0</code>, then <code>while (roll != 6) { roll = (1..6).random() ... }</code>. Keep a counter variable for the number of rolls.',
  }
},
{ id:22, sec:'loops', type:'build', diff:2, emoji:'&#128272;', title:'PIN Checker',
  body:{
    steps:['Set a variable <code>correctPin = "4821"</code>.',
           'Give the user 3 attempts using a loop.',
           'If they get it right, print <strong>"Access granted!"</strong> and stop.',
           'If they fail all 3, print <strong>"Account locked."</strong>',
           'After each wrong guess, tell them how many attempts remain.'],
    io:[{t:'p',s:'Enter PIN:'},{t:'u',s:'1234'},{t:'out',s:'Wrong PIN. 2 attempts remaining.'},{t:'p',s:'Enter PIN:'},{t:'u',s:'4821'},{t:'out',s:'Access granted!'}],
    hint:'Use <code>for (attempt in 1..3)</code> and <code>break</code> to exit early. Remaining = <code>3 - attempt</code>.',
    stretch:'After the 2nd wrong attempt, add a warning: <strong>"Warning: 1 attempt remaining!"</strong>',
  }
},
{ id:23, sec:'loops', type:'build', diff:2, emoji:'&#128200;', title:'Number Collector',
  body:{
    steps:['Keep asking the user to enter a number until they type <strong>"done"</strong>.',
           'If the input is "done", stop the loop.',
           'Otherwise convert to a Double, add to a running total, and increment a counter.',
           'After the loop, print the total, count, and average.'],
    io:[{t:'p',s:"Enter a number (or 'done' to finish):"},{t:'u',s:'12'},{t:'p',s:"Enter a number (or 'done' to finish):"},{t:'u',s:'7.5'},{t:'p',s:"Enter a number (or 'done' to finish):"},{t:'u',s:'done'},{t:'out',s:'You entered 2 numbers.\nTotal: 19.5\nAverage: 9.75'}],
    hint:'Use <code>while (true)</code> and <code>break</code> when the input equals <code>"done"</code>. Keep <code>var total = 0.0</code> and <code>var count = 0</code> before the loop.',
  }
},
{ id:24, sec:'loops', type:'finish', diff:2, emoji:'&#128203;', title:'Times Table Tester',
  body:{
    desc:'Complete this quiz that asks 5 times-table questions and gives a score at the end.',
    code:`<span class="kw">fun</span> <span class="fn">main</span>() {
    print(<span class="str">"Which times table do you want to practise? "</span>)
    <span class="kw">val</span> table = readln().toInt()
    <span class="kw">var</span> score = <span class="num">0</span>

    <span class="kw">for</span> (i <span class="kw">in</span> <span class="num">1</span>..<span class="num">5</span>) {
        <span class="kw">val</span> multiplier = <span class="hole">/* random number between 1 and 12 */</span>
        <span class="kw">val</span> answer     = <span class="hole">/* the correct answer */</span>
        print(<span class="str">"What is $table x $multiplier? "</span>)
        <span class="kw">val</span> guess = readln().toInt()
        <span class="kw">if</span> (<span class="hole">/* guess is correct */</span>) {
            println(<span class="str">"Correct! &#10003;"</span>)
            <span class="hole">// add 1 to score</span>
        } <span class="kw">else</span> {
            println(<span class="hole">/* "Wrong! The answer was ..." */</span>)
        }
    }
    println(<span class="hole">/* print final score out of 5 */</span>)
}`,
    hint:'Random: <code>(1..12).random()</code>. Correct answer: <code>table * multiplier</code>. Compare with <code>if (guess == answer)</code>.',
    stretch:'Print a different ending message based on the score: "Perfect!", "Well done", "Keep practising!".',
  }
},
{ id:25, sec:'loops', type:'fix', diff:3, emoji:'&#128027;', title:'The Fizzy Loop',
  body:{
    desc:'This code should print FizzBuzz from 1 to 20. It\'s completely broken. Find and fix <strong>all four bugs</strong>.',
    code:`<span class="kw">fun</span> <span class="fn">main</span>() {
    <span class="kw">for</span> (i <span class="kw">in</span> <span class="num">1</span>..<span class="num">20</span>) {
        <span class="kw">if</span> (i % <span class="num">3</span> == <span class="num">0</span> &amp;&amp; i % <span class="num">5</span> == <span class="num">0</span>) {
            println(<span class="str">"FizzBuzz"</span>)
        } <span class="bug"><span class="kw">if</span></span> (i % <span class="num">3</span> == <span class="num">0</span>) {        <span class="cmt">// bug 1: missing else</span>
            println(<span class="str">"Fizz"</span>)
        } <span class="kw">else</span> <span class="kw">if</span> (i % <span class="num">5</span> == <span class="num">0</span>) {
            println(<span class="str">"Buzz"</span>)
        } <span class="kw">else</span> {
            println(<span class="bug">i.toFloat()</span>)    <span class="cmt">// bug 2: wrong type</span>
        }
    }
    println(<span class="str">"Done! Printed <span class="bug">$I</span> numbers"</span>)  <span class="cmt">// bug 3: wrong case</span>
}`,
    hint:'The first <code>if</code> (FizzBuzz case) needs to connect via <code>else if</code> to the rest, not be a separate <code>if</code>. Print just <code>i</code>, not <code>i.toFloat()</code>. Kotlin variable names are case-sensitive.',
    stretch:'Rewrite the whole thing using a <code>when</code> expression instead of <code>if/else if</code>.',
  }
},

// ── LISTS ─────────────────────────────────────────────────────────────────────
{ id:26, sec:'lists', type:'build', diff:1, emoji:'&#128722;', title:'Shopping List',
  body:{
    steps:['Create a list called <code>shopping</code> with 4 or 5 items.',
           'Print the number of items, the first item, and the last item.',
           'Use a loop to print every item, numbered from 1.'],
    io:[{t:'out',s:'You have 4 items to buy.\nFirst: apples   Last: milk\n1. apples\n2. bread\n3. cheese\n4. milk'}],
    hint:'Use <code>shopping.size</code>, <code>shopping[0]</code>, and <code>shopping.last()</code>. Loop with <code>for (item in shopping)</code>.',
  }
},
{ id:27, sec:'lists', type:'build', diff:2, emoji:'&#127942;', title:'Biggest Number in a List',
  body:{
    steps:['Create this list: <code>listOf(34, 7, 88, 12, 55, 3, 91, 26)</code>',
           'Without using <code>.max()</code>, loop through and track the biggest number seen so far.',
           'Print the biggest number at the end.'],
    io:[{t:'out',s:'The biggest number is 91.'}],
    hint:'Start with <code>var biggest = numbers[0]</code>. Then in your loop: <code>if (n &gt; biggest) { biggest = n }</code>',
    stretch:'Now also find the smallest number using the same approach.',
  }
},
{ id:28, sec:'lists', type:'build', diff:2, emoji:'&#128221;', title:'Build a List from Scratch',
  body:{
    steps:['Create an <strong>empty</strong> mutable list of strings called <code>names</code>.',
           'Add five names to it using <code>.add()</code>.',
           'Remove the second name (index 1).',
           'Print the final list and its size.'],
    io:[{t:'out',s:'[Alice, Charlie, Diana, Eve]\n4 names in the list.'}],
    hint:'Create with <code>val names = mutableListOf&lt;String&gt;()</code>. Use <code>names.add("Alice")</code> and <code>names.removeAt(1)</code>.',
  }
},
{ id:29, sec:'lists', type:'build', diff:2, emoji:'&#127798;', title:'Class Register',
  body:{
    steps:['Create a list of 5 student names and a matching list of 5 scores (0–100).',
           'Loop through both together and print each name, score, and whether they PASSED (≥50) or FAILED.',
           'At the end, print how many students passed.'],
    io:[{t:'out',s:'Alice   - 78 - PASSED\nBob     - 43 - FAILED\nCharlie - 91 - PASSED\nDiana   - 50 - PASSED\nEve     - 29 - FAILED\n\n3 out of 5 students passed.'}],
    hint:'Use <code>for (i in 0..4)</code> to access both <code>names[i]</code> and <code>scores[i]</code>. Keep a <code>var passCount = 0</code> counter.',
  }
},
{ id:30, sec:'lists', type:'build', diff:2, emoji:'&#128221;', title:'To-Do List Builder',
  body:{
    steps:['Create an empty mutable list of strings called <code>tasks</code>.',
           'Keep asking the user to add a task, or type <strong>"done"</strong> to finish.',
           'After the loop, print every task numbered from 1.'],
    io:[{t:'p',s:"Add a task (or 'done' to finish):"},{t:'u',s:'Buy milk'},{t:'p',s:"Add a task (or 'done' to finish):"},{t:'u',s:'Finish homework'},{t:'p',s:"Add a task (or 'done' to finish):"},{t:'u',s:'done'},{t:'out',s:'Your to-do list:\n1. Buy milk\n2. Finish homework'}],
    stretch:'After printing, ask for a task number to mark as done. Print the list again with "&#10003;" next to that item.',
  }
},
{ id:31, sec:'lists', type:'build', diff:2, emoji:'&#128200;', title:'Score Tracker',
  body:{
    steps:['Ask "How many scores?" and read as an Int.',
           'Use a loop to read that many scores into a list.',
           'Print: highest, lowest, average (1 decimal place), and how many are above average.'],
    io:[{t:'p',s:'How many scores?'},{t:'u',s:'4'},{t:'out',s:'Highest: 95\nLowest: 42\nAverage: 75.3\nAbove average: 2 scores'}],
    hint:'Use <code>scores.max()</code>, <code>scores.min()</code>, and <code>scores.average()</code>. Count above-average with <code>scores.count { it &gt; average }</code>.',
  }
},
{ id:32, sec:'lists', type:'finish', diff:2, emoji:'&#128269;', title:'Name Search',
  body:{
    desc:'Complete this program that searches for a name in a list and reports its position.',
    code:`<span class="kw">fun</span> <span class="fn">main</span>() {
    <span class="kw">val</span> names = <span class="fn">listOf</span>(
        <span class="str">"Alice"</span>, <span class="str">"Bob"</span>, <span class="str">"Charlie"</span>, <span class="str">"Diana"</span>, <span class="str">"Eve"</span>, <span class="str">"Frank"</span>
    )
    print(<span class="str">"Search for a name: "</span>)
    <span class="kw">val</span> search = <span class="hole">/* read input */</span>
    <span class="kw">val</span> index  = <span class="hole">/* find the index, or -1 if not found */</span>
    <span class="kw">if</span> (<span class="hole">/* name was found */</span>) {
        println(<span class="hole">/* "$search found at position ..." (1-based) */</span>)
    } <span class="kw">else</span> {
        println(<span class="hole">/* not found message */</span>)
    }
}`,
    hint:'Use <code>names.indexOf(search)</code> — it returns -1 if not found. Add 1 to the index for a human-friendly position number.',
    stretch:'Make it case-insensitive. Compare with <code>.lowercase()</code> on both sides.',
  }
},
{ id:33, sec:'lists', type:'fix', diff:2, emoji:'&#128027;', title:'Broken Shopping Total',
  body:{
    desc:'This program collects item prices and prints the total. It has <strong>four bugs</strong>. Find and fix them.',
    code:`<span class="kw">fun</span> <span class="fn">main</span>() {
    print(<span class="str">"How many items are you buying? "</span>)
    <span class="kw">val</span> count = readln().toInt()
    <span class="kw">val</span> prices = <span class="bug">listOf</span>&lt;Double&gt;()         <span class="cmt">// bug 1: can't add to this</span>
    <span class="kw">var</span> total = <span class="num">0.0</span>
    <span class="kw">for</span> (i <span class="kw">in</span> <span class="num">1</span>..count) {
        print(<span class="str">"Price of item $i: \xA3"</span>)
        <span class="kw">val</span> price = <span class="bug">readln().toInt()</span>        <span class="cmt">// bug 2: prices can be decimals</span>
        prices.add(price)
        total = <span class="bug">total - price</span>              <span class="cmt">// bug 3: wrong operator</span>
    }
    println(<span class="str">"You bought \${<span class="bug">prices.length</span>} items."</span>) <span class="cmt">// bug 4: wrong property</span>
    println(<span class="str">"Total: \xA3$total"</span>)
}`,
  }
},
{ id:34, sec:'lists', type:'finish', diff:3, emoji:'&#127922;', title:'Dice Roller Stats',
  body:{
    desc:'Complete this program that rolls a 6-sided die 100 times and prints a bar chart of results.',
    code:`<span class="kw">fun</span> <span class="fn">main</span>() {
    <span class="kw">val</span> counts = <span class="fn">MutableList</span>(<span class="num">6</span>) { <span class="num">0</span> }  <span class="cmt">// counts[0] = times we rolled 1, etc.</span>

    <span class="kw">repeat</span>(<span class="num">100</span>) {
        <span class="kw">val</span> roll = (<span class="num">1</span>..<span class="num">6</span>).<span class="fn">random</span>()
        <span class="hole">// TODO: update the correct index in counts</span>
    }

    <span class="kw">for</span> (i <span class="kw">in</span> <span class="hole">/* ??? */</span>) {
        <span class="kw">val</span> face  = <span class="hole">/* face number (1-6) */</span>
        <span class="kw">val</span> count = <span class="hole">/* how many times it was rolled */</span>
        <span class="kw">val</span> bar   = <span class="str">"#"</span>.<span class="fn">repeat</span>(count)
        println(<span class="str">"$face: $bar ($count)"</span>)
    }
}`,
    hint:'The die shows face 1 when <code>roll == 1</code>, which maps to <code>counts[0]</code> (i.e. <code>counts[roll - 1]</code>). Loop <code>i in 0..5</code> then <code>face = i + 1</code>, <code>count = counts[i]</code>.',
  }
},
{ id:35, sec:'lists', type:'fix', diff:3, emoji:'&#128465;', title:'The List Disaster',
  body:{
    desc:'This code removes all scores below 50 and prints the highest. It crashes at runtime. Find and fix <strong>three bugs</strong> — one is particularly tricky.',
    code:`<span class="kw">fun</span> <span class="fn">main</span>() {
    <span class="kw">val</span> scores = <span class="fn">mutableListOf</span>(<span class="num">88</span>, <span class="num">42</span>, <span class="num">95</span>, <span class="num">17</span>, <span class="num">63</span>, <span class="num">5</span>, <span class="num">71</span>)

    <span class="kw">for</span> (i <span class="kw">in</span> <span class="num">0</span>..<span class="bug">scores.size</span>) {      <span class="cmt">// bug 1: off-by-one</span>
        <span class="kw">if</span> (scores[i] &lt; <span class="num">50</span>) {
            scores.<span class="fn">removeAt</span>(i)          <span class="cmt">// bug 2 (very tricky!)</span>
        }
    }
    println(<span class="str">"High score: \${<span class="bug">scores.max</span>}"</span>)  <span class="cmt">// bug 3</span>
}`,
    hint:'Removing items while iterating by index causes skipped elements and crashes. Replace the whole loop with <code>scores.removeAll { it &lt; 50 }</code> — one line, totally safe. Also <code>scores.max</code> should be <code>scores.max()</code>.',
  }
},
{ id:36, sec:'lists', type:'build', diff:3, emoji:'&#128202;', title:'Leaderboard',
  body:{
    steps:['Create a list of 5 player names and a matching list of scores.',
           'Print a leaderboard with the <strong>highest score first</strong>, showing rank, name, and score.',
           'Also print the average score and the top player\'s name.'],
    io:[{t:'out',s:'#1  Alex     — 9400\n#2  Jordan   — 8750\n#3  Sam      — 7200\n#4  Riley    — 6800\n#5  Morgan   — 5100\n\nAverage: 7450\nTop player: Alex'}],
    hint:'Use <code>val pairs = names.zip(scores)</code> to pair them, then <code>.sortedByDescending { it.second }</code> to sort.',
    stretch:'Add the user\'s own name and score via <code>readln()</code>, insert them into the list, and re-print the leaderboard.',
  }
},

// ── PUTTING IT TOGETHER ────────────────────────────────────────────────────────
{ id:37, sec:'combined', type:'build', diff:3, emoji:'&#127829;', title:'Pizza Order Calculator',
  body:{
    steps:['Ask for the <strong>number of pizzas</strong> and the <strong>size</strong> (small / medium / large).',
           'Use <code>when</code> to find the price: small = \xA37, medium = \xA310, large = \xA314.',
           'If they order <strong>3 or more large</strong>, apply a 10% discount.',
           'Print the total and whether the discount was applied.'],
    io:[{t:'p',s:'How many pizzas?'},{t:'u',s:'4'},{t:'p',s:'Size (small/medium/large)?'},{t:'u',s:'large'},{t:'out',s:'Subtotal: \xA356.00\n10% discount applied!\nTotal: \xA350.40'}],
  }
},
{ id:38, sec:'combined', type:'build', diff:3, emoji:'&#128274;', title:'Password Strength Checker',
  body:{
    steps:['Ask the user to enter a password.',
           'Print <strong>WEAK</strong> (fewer than 6 chars), <strong>OK</strong> (6–10 chars), or <strong>STRONG</strong> (over 10 chars AND contains at least one digit).'],
    io:[{t:'p',s:'Enter a password:'},{t:'u',s:'kotlin123'},{t:'out',s:'Strength: OK'}],
    hint:'Check for a digit with <code>password.any { it.isDigit() }</code>. Try <code>it.isUpperCase()</code> for capitals.',
    stretch:'Also require at least one uppercase letter for STRONG. And add a fourth rating: EXCELLENT if length > 14 with digits and capitals.',
  }
},
{ id:39, sec:'combined', type:'build', diff:3, emoji:'&#128100;', title:'Mini Quiz Game',
  body:{
    steps:['Create a list of 5 questions and a matching list of correct answers.',
           'Loop through the questions, ask each one, and store the user\'s answers in a third list.',
           'After all questions, loop through and print each Q, the correct answer, the user\'s answer, and &#10003; or &#10007;.',
           'Print the final score with a message based on how they did.'],
    io:[{t:'out',s:'--- Results ---\nQ1: What is the capital of France?\n    Correct: paris   You said: paris   \u2713\nQ2: How many sides does a hexagon have?\n    Correct: 6   You said: 7   \u2717\n\nScore: 4/5 \u2014 Great job!'}],
    hint:'Use <code>.lowercase()</code> on both the correct answer and user\'s answer before comparing, so capitalisation doesn\'t matter.',
  }
},
{ id:40, sec:'combined', type:'build', diff:4, emoji:'&#127919;', title:'The Guessing Game',
  body:{
    steps:['The computer picks a secret number between 1 and 20 using <code>(1..20).random()</code>.',
           'Give the player <strong>5 attempts</strong>.',
           'After each wrong guess, say whether the answer is higher or lower.',
           'Print whether they won or lost and how many guesses they used.'],
    io:[{t:'out',s:'Guess a number (1-20):'},{t:'u',s:'10'},{t:'out',s:'Too low!'},{t:'u',s:'15'},{t:'out',s:'Too high!'},{t:'u',s:'12'},{t:'out',s:'Correct! You got it in 3 guesses.'}],
    hint:'Use <code>break</code> to exit the loop early if they guess correctly. Track whether they won with a <code>var won = false</code> flag.',
  }
},
{ id:41, sec:'combined', type:'finish', diff:3, emoji:'&#128260;', title:'Palindrome Detector',
  body:{
    desc:'Complete the function so it returns <code>true</code> if a word reads the same forwards and backwards. Do <strong>not</strong> use <code>.reversed()</code> — use the two-pointer approach.',
    code:`<span class="kw">fun</span> <span class="fn">isPalindrome</span>(word: String): Boolean {
    <span class="kw">val</span> lower = word.<span class="fn">lowercase</span>()
    <span class="kw">var</span> left  = <span class="num">0</span>
    <span class="kw">var</span> right = lower.length - <span class="num">1</span>

    <span class="kw">while</span> (<span class="hole">/* ??? */</span>) {
        <span class="kw">if</span> (<span class="hole">/* ??? */</span>) {
            <span class="kw">return</span> <span class="kw">false</span>
        }
        <span class="hole">// move the pointers inward</span>
    }
    <span class="kw">return</span> <span class="kw">true</span>
}

<span class="kw">fun</span> <span class="fn">main</span>() {
    <span class="kw">val</span> words = <span class="fn">listOf</span>(<span class="str">"racecar"</span>, <span class="str">"kotlin"</span>, <span class="str">"level"</span>, <span class="str">"hello"</span>, <span class="str">"madam"</span>)
    <span class="kw">for</span> (w <span class="kw">in</span> words) println(<span class="str">"$w \u2192 \${<span class="fn">isPalindrome</span>(w)}"</span>)
}`,
    hint:'The while loop runs while <code>left &lt; right</code>. Compare <code>lower[left]</code> with <code>lower[right]</code>. Then <code>left++</code> and <code>right--</code>.',
  }
},
{ id:42, sec:'combined', type:'finish', diff:4, emoji:'&#127942;', title:'Most Popular Item',
  body:{
    desc:'Complete this function so it returns whichever item appears most often in a list.',
    code:`<span class="kw">fun</span> <span class="fn">mostPopular</span>(items: List&lt;String&gt;): String {
    <span class="kw">var</span> bestItem  = items[<span class="num">0</span>]
    <span class="kw">var</span> bestCount = <span class="num">0</span>

    <span class="kw">for</span> (item <span class="kw">in</span> items) {
        <span class="kw">val</span> count = <span class="hole">/* count how many times 'item' appears in 'items' */</span>
        <span class="kw">if</span> (<span class="hole">/* this item beats the current best */</span>) {
            bestItem  = item
            bestCount = count
        }
    }
    <span class="kw">return</span> bestItem
}

<span class="kw">fun</span> <span class="fn">main</span>() {
    <span class="kw">val</span> votes = <span class="fn">listOf</span>(<span class="str">"dog"</span>,<span class="str">"cat"</span>,<span class="str">"dog"</span>,<span class="str">"fish"</span>,<span class="str">"cat"</span>,<span class="str">"dog"</span>,<span class="str">"cat"</span>,<span class="str">"dog"</span>)
    println(<span class="str">"Winner: \${<span class="fn">mostPopular</span>(votes)}"</span>)  <span class="cmt">// should print "dog"</span>
}`,
    hint:'Count occurrences with <code>items.count { it == item }</code>. Compare that count against <code>bestCount</code>.',
  }
},
];

// ─── FILTER STATE ─────────────────────────────────────────────────────────────
const F = { fd:'all', ft:'all' };

// ─── PROGRESS ─────────────────────────────────────────────────────────────────
function getDone() {
  try { return JSON.parse(localStorage.getItem('kt_done') || '[]'); }
  catch(e) { return []; }
}
function saveDone(arr) {
  try { localStorage.setItem('kt_done', JSON.stringify(arr)); } catch(e) {}
}
function toggleDone(id, el, e) {
  e.stopPropagation();
  let done = getDone();
  const card = document.getElementById('task-'+id);
  if (done.includes(id)) {
    done = done.filter(d => d !== id);
    card.classList.remove('done');
  } else {
    done.push(id);
    card.classList.add('done');
  }
  saveDone(done);
  updateProgress();
}
function updateProgress() {
  const done = getDone();
  const n = done.length, total = TASKS.length;
  document.getElementById('pFill').style.width = (n/total*100)+'%';
  document.getElementById('pLabel').innerHTML = '<strong>'+n+'</strong> / '+total+' done';
}

// ─── RENDER ───────────────────────────────────────────────────────────────────
const DIFF_LABELS = ['','Very Easy','Easy','Medium','Spicy'];

function diffPips(d) {
  let h = '';
  for(let i=1;i<=4;i++) h += `<div class="diff-pip ${i<=d?'on-'+d:''}"></div>`;
  return h;
}

function ioLine(line) {
  if(line.t==='p')   return `<span class="io-prompt">${line.s}</span>\n`;
  if(line.t==='u')   return `<span class="io-user">${line.s}</span>\n`;
  return `<span class="io-out">${line.s}</span>\n`;
}

function buildCard(t) {
  const done = getDone().includes(t.id);
  const b = t.body;
  let inner = '';

  // callout
  if(b.callout) inner += `<div class="callout">${b.callout}</div>`;
  // desc
  if(b.desc) inner += `<p class="task-desc">${b.desc}</p>`;
  // steps
  if(b.steps) {
    inner += '<ol class="steps-list">';
    b.steps.forEach((s,i) => inner += `<li><span class="step-n">${i+1}</span><span>${s}</span></li>`);
    inner += '</ol>';
  }
  // code block
  if(b.code) {
    inner += '<div class="code-label">Code</div>';
    inner += `<pre class="code-block">${b.code}</pre>`;
  }
  // I/O
  if(b.io) {
    inner += '<div class="io-label">Sample run</div>';
    inner += '<div class="io-block">';
    b.io.forEach(l => inner += ioLine(l));
    inner += '</div>';
  }
  // hint
  if(b.hint) {
    const hid = 'h'+t.id;
    inner += `<button class="hint-btn" onclick="toggleHint('${hid}',this)">&#128161; Show hint</button>`;
    inner += `<div class="hint-box" id="${hid}">${b.hint}</div>`;
  }
  // stretch
  if(b.stretch) inner += `<div class="stretch-box"><strong>+ Stretch:</strong> ${b.stretch}</div>`;

  return `
<div class="task-card${done?' done':''}" id="task-${t.id}"
     data-diff="${t.diff}" data-type="${t.type}" data-sec="${t.sec}">
  <div class="card-head" onclick="toggleCard(${t.id})">
    <div class="card-check" onclick="toggleDone(${t.id},this,event)">
      <svg viewBox="0 0 12 12" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round">
        <polyline points="1.5,6 5,9.5 10.5,2.5"/>
      </svg>
    </div>
    <span class="card-num">${String(t.id).padStart(2,'0')}</span>
    <span class="card-emoji">${t.emoji}</span>
    <span class="task-title">${t.title}</span>
    <div class="diff-pips">${diffPips(t.diff)}</div>
    <span class="diff-label">${DIFF_LABELS[t.diff]}</span>
    <span class="type-chip type-${t.type}">${t.type==='build'?'Build':t.type==='fix'?'Fix':'Finish'}</span>
    <span class="chevron">&#9654;</span>
  </div>
  <div class="card-body">${inner}</div>
</div>`;
}

function render() {
  const done = getDone();
  const main = document.getElementById('taskMain');
  let html = '';
  let visible = 0;

  SECTIONS.forEach(sec => {
    const secTasks = TASKS.filter(t => t.sec === sec.id);
    const visInSec = secTasks.filter(t =>
      (F.fd==='all' || String(t.diff)===F.fd) &&
      (F.ft==='all' || t.type===F.ft)
    );
    if(visInSec.length === 0) return;
    visible += visInSec.length;

    html += `
<div class="section-header">
  <span class="section-icon">${sec.icon}</span>
  <div class="section-info">
    <h2>${sec.label}</h2>
    <p>${sec.desc}</p>
  </div>
  <span class="section-count">${visInSec.length} task${visInSec.length!==1?'s':''}</span>
</div>
<div class="section-line"></div>`;

    secTasks.forEach(t => {
      const show = (F.fd==='all' || String(t.diff)===F.fd) && (F.ft==='all' || t.type===F.ft);
      html += buildCard(t);
      if(!show) html = html.replace(`id="task-${t.id}"`, `id="task-${t.id}" class="task-card hidden${done.includes(t.id)?' done':''}"`).replace('task-card hidden done','task-card done hidden');
    });
  });

  main.innerHTML = html;
  document.getElementById('statsLabel').innerHTML = `Showing <strong>${visible}</strong> of ${TASKS.length} tasks`;
  document.getElementById('noResults').style.display = visible===0?'block':'none';
  updateProgress();
}

// ─── INTERACTIONS ─────────────────────────────────────────────────────────────
function toggleCard(id) {
  document.getElementById('task-'+id).classList.toggle('open');
}
function toggleHint(hid, btn) {
  const box = document.getElementById(hid);
  box.classList.toggle('open');
  btn.innerHTML = box.classList.contains('open') ? '&#128161; Hide hint' : '&#128161; Show hint';
}
function collapseAll() {
  document.querySelectorAll('.task-card.open').forEach(c => c.classList.remove('open'));
}

function setFilter(key, val, btn) {
  F[key] = val;
  // update button styles
  const group = btn.closest('.filter-group');
  group.querySelectorAll('.filter-btn').forEach(b => {
    b.className = 'filter-btn';
    if(b===btn) {
      if(val==='all') b.classList.add('active-all');
      else if(key==='fd') b.classList.add('active-d'+val);
      else b.classList.add('active-type');
    }
  });
  applyFilters();
}

function applyFilters() {
  let visible = 0;
  // Hide/show section headers dynamically
  document.querySelectorAll('.task-card').forEach(card => {
    const diff = card.dataset.diff;
    const type = card.dataset.type;
    const show = (F.fd==='all' || diff===F.fd) && (F.ft==='all' || type===F.ft);
    card.classList.toggle('hidden', !show);
    if(show) visible++;
  });
  // Hide section blocks where all tasks are hidden
  document.querySelectorAll('.section-header').forEach(sh => {
    const line = sh.nextElementSibling;
    let nextEl = line ? line.nextElementSibling : null;
    let anyVisible = false;
    while(nextEl && nextEl.classList.contains('task-card')) {
      if(!nextEl.classList.contains('hidden')) anyVisible = true;
      nextEl = nextEl.nextElementSibling;
    }
    sh.style.display = anyVisible ? '' : 'none';
    if(line) line.style.display = anyVisible ? '' : 'none';
  });
  document.getElementById('statsLabel').innerHTML = `Showing <strong>${visible}</strong> of ${TASKS.length} tasks`;
  document.getElementById('noResults').style.display = visible===0?'block':'none';
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
render();
