// ===== 3.7 Regular Expressions (Regex) =====
// Practice tool: https://regex101.com

// ----- Basic Syntax -----
{
  const pattern1 = /hello/; // literal (most common)
  const pattern2 = new RegExp("hello"); // constructor (dynamic patterns)
  console.log(pattern1.test("hello world")); // true
  console.log(pattern2.test("hi there")); // false
}

// ----- Character Classes -----
{
  console.log(/h.t/.test("hot")); // . any character
  console.log(/\d\d/.test("42")); // \d digit
  console.log(/\D/.test("a")); // \D non-digit
  console.log("hello_123".match(/\w+/)[0]); // \w word characters
  console.log(/\s/.test("a b")); // \s whitespace
  console.log("aeiou xyz".match(/[aeiou]/g)); // [abc] any of these
  console.log("a1b2".match(/[^0-9]/g)); // [^abc] NOT these
  console.log("Hi 123".match(/[A-Za-z]/g)); // [a-z] range
}

// ----- Quantifiers -----
{
  console.log(/^\d*$/.test("")); // * 0 or more -> true
  console.log(/^\d+$/.test("")); // + 1 or more -> false
  console.log(/colou?r/.test("color"), /colou?r/.test("colour")); // ? optional
  console.log(/^\d{3}$/.test("123")); // {3} exactly 3
  console.log(/^\d{2,5}$/.test("12345")); // {2,5} between 2 and 5
  console.log(/^\w{3,}$/.test("ab")); // {3,} 3 or more -> false
}

// ----- Anchors and Boundaries -----
{
  console.log(/^hello$/.test("hello")); // true (exact match)
  console.log(/^hello$/.test("hello world")); // false (extra text)
  console.log(/^hello/.test("hello world")); // true (starts with)
  console.log(/world$/.test("hello world")); // true (ends with)
  console.log(/\bcat\b/.test("catch")); // false (not a whole word)
  console.log(/\bcat\b/.test("my cat")); // true
}

// ----- Groups -----
{
  const match = "2025-01-15".match(/(\d{4})-(\d{2})-(\d{2})/);
  console.log(match[0], match[1], match[2], match[3]); // full, year, month, day
}
{
  const match = "2025-01-15".match(
    /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/,
  );
  console.log(match.groups.year, match.groups.month, match.groups.day);
}

// ----- Alternation and Non-Capturing Groups -----
{
  console.log(/cat|dog/.test("I have a cat")); // true
  console.log(/cat|dog/.test("I have a dog")); // true
  console.log(/(?:http|https):\/\//.test("https://example.com")); // true
}

// ----- Flags -----
{
  console.log("Hello hello HELLO".match(/hello/gi)); // g = all, i = ignore case
  console.log("start one\nstart two".match(/^start/gm)); // m = each line
}

// ----- String Methods with Regex -----
{
  const text = "My phone is 123-456-7890 or 098-765-4321";
  console.log(/\d{3}-\d{3}-\d{4}/.test(text)); // test
  console.log(text.match(/\d{3}-\d{3}-\d{4}/g)); // match
  console.log(text.replace(/\d{3}-\d{3}-\d{4}/g, "[REDACTED]")); // replace
  console.log("one, two,  three".split(/,\s*/)); // split
  console.log(text.search(/\d{3}/)); // search -> 12
  console.log("aabbcc".replaceAll(/[a-b]/g, "x")); // replaceAll
}

// ----- Real-World Patterns -----
{
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  console.log(
    "email:",
    emailRegex.test("alice@example.com"),
    emailRegex.test("invalid@"),
    emailRegex.test("no-at-sign.com"),
  );

  // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
  const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  console.log(
    "password:",
    strongPassword.test("Passw0rd"),
    strongPassword.test("password"),
    strongPassword.test("SHORT1A"),
  );

  const phone = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
  console.log(
    "phone:",
    phone.test("123-456-7890"),
    phone.test("(123) 456-7890"),
    phone.test("1234567890"),
  );

  const url = /^https?:\/\/[\w.-]+\.[a-z]{2,}(\/\S*)?$/i;
  console.log(
    "url:",
    url.test("https://example.com"),
    url.test("http://sub.domain.co.uk/path"),
    url.test("not a url"),
  );

  const slug = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  console.log(
    "slug:",
    slug.test("hello-world"),
    slug.test("my-blog-post"),
    slug.test("Hello World"),
    slug.test("invalid--slug"),
  );
}

// ----- Lookahead and Lookbehind (Advanced) -----
{
  console.log(/\d+(?= dollars)/.exec("100 dollars")[0]); // followed by " dollars"
  console.log(/\d+(?! dollars)/.exec("100 euros")[0]); // NOT followed by " dollars"
  console.log(/(?<=\$)\d+/.exec("$100")[0]); // preceded by $
  console.log(/(?<!\$)\d+/.exec("€100")[0]); // NOT preceded by $
}
