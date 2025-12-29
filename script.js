const anotherSubStringInput = document.querySelector('.another-sub-string')
const anotherSubStringOutput = document.querySelector(
  '.another-sub-string-output'
)
const manualSubStringInput = document.querySelector('.manual-sub-string')
const manualSubString2Input = document.querySelector('.manual-sub-string2')
const manualSubStringOutput = document.querySelector(
  '.manual-sub-string-output'
)
const rotationStringInput = document.querySelector('.rotation-string')
const rotationStringOutput = document.querySelector('.rotation-string-output')
const countWordInput = document.querySelector('.count-words')
const countWordOutput = document.querySelector('.count-words-output')
const checkPangramInput = document.querySelector('.check-pangram')
const checkPangramOutput = document.querySelector('.check-pangram-output')
const removeDuplicateWordInput = document.querySelector('.remove-dup-word')
const removeDuplicateWordOutput = document.querySelector(
  '.remove-dup-word-output'
)
const longestPalindromicInput = document.querySelector('.longest-palindromic')
const longestPalindromicOutput = document.querySelector(
  '.longest-palindromic-output'
)
const anagramPairsInput = document.querySelector('.anagram-pairs')
const anagramPairsOutput = document.querySelector('.anagram-pairs-output')
const withOutRepeatSubStrInput = document.querySelector(
  '.without-rep-substring'
)
const withOutRepeatSubStrOutput = document.querySelector(
  '.without-rep-substring-output'
)

function anotherSubStr(input) {
  let [a, b] = input.split(' ')
  if (!a || !b) {
    anotherSubStringOutput.innerHTML = ''
    return
  }
  let firstStr = a.length
  let secondStr = b.length
  let isSubStr = false

  for (let i = 0; i <= firstStr - secondStr; i++) {
    let j
    for (j = 0; j < secondStr; j++) {
      if (a[i + j] !== b[j]) {
        break
      }
    }
    if (j === secondStr) {
      isSubStr = true
    }
  }
  anotherSubStringOutput.innerHTML = `${isSubStr ? 'true' : 'false'}`
}

anotherSubStringInput.addEventListener('input', (e) => {
  anotherSubStr(e.target.value)
})

function manualSearchSubStr(str1, str2) {
  let first = str1.length
  let second = str2.length
  if (!str1 || !str2) {
    manualSubStringOutput.innerHTML = ''
    return
  }
  let index = 0
  for (let i = 0; i <= first - second; i++) {
    let j
    for (j = 0; j < second; j++) {
      if (str1[i + j] !== str2[j]) {
        break
      }
    }
    if (j === second) {
      index = i
    }
  }
  manualSubStringOutput.innerHTML = `Found at index ${index}`
}

manualSubStringInput.addEventListener('input', () => {
  manualSearchSubStr(manualSubStringInput.value, manualSubString2Input.value)
})

manualSubString2Input.addEventListener('input', () => {
  manualSearchSubStr(manualSubStringInput.value, manualSubString2Input.value)
})

function rotationString(input) {
  let [str1, str2] = input.split(' ')
  if (!str1 || !str2) {
    rotationStringOutput.innerHTML = ''
    return
  }
  let str1Len = str1.length
  let addString = str1 + str2
  let isRotate = false

  for (let i = 0; i <= addString.length - str1Len; i++) {
    let j
    for (j = 0; j < str1Len; j++) {
      if (addString[i + j] !== str2[j]) {
        break
      }
    }
    if (j === str1Len) {
      isRotate = true
    }
  }
  if (str1Len !== str2.length) {
    isRotate = false
  }
  rotationStringOutput.innerHTML = `${isRotate ? 'Rotation' : 'Not Rotation'}`
}

rotationStringInput.addEventListener('input', (e) => {
  rotationString(e.target.value)
})

function countWord(input) {
  if (!input) {
    countWordOutput.innerHTML = ''
    return
  }
  let words = input.toLowerCase().split(' ')
  let countWord = words.reduce((acc, word) => {
    acc[word] = (acc[word] || 0) + 1
    return acc
  }, {})
  countWordOutput.innerHTML = `${JSON.stringify(countWord)}`
}

countWordInput.addEventListener('input', (e) => {
  countWord(e.target.value)
})

function checkPangram(input) {
  if (!input) {
    checkPangramOutput.innerHTML = ''
    return
  }
  const lowerStr = input.toLowerCase()
  let isLowerStr = true
  for (let char of 'abcdefghijklmnopqrstuvwxyz') {
    if (lowerStr.indexOf(char) === -1) {
      isLowerStr = false
    }
  }
  checkPangramOutput.innerHTML = `${isLowerStr ? 'Pangram' : 'Not Pangram'}`
}

checkPangramInput.addEventListener('input', (e) => {
  checkPangram(e.target.value)
})

function removeDuplicateWord(input) {
  if (!input) {
    removeDuplicateWordOutput.innerHTML = ''
    return
  }
  const words = input.split(' ')
  const a = {}
  const result = []
  for (let word of words) {
    if (!a[word]) {
      a[word] = true
      result.push(word)
    }
  }
  removeDuplicateWordOutput.innerHTML = `${result.join(' ')}`
}

removeDuplicateWordInput.addEventListener('input', (e) => {
  removeDuplicateWord(e.target.value)
})

function longestPalindromic(str) {
  if (str.length <= 1) {
    longestPalindromicOutput.innerHTML = str
    return
  }
  let start = 0,
    maxLength = 1
  function expandAroundCenter(left, right) {
    while (left >= 0 && right < str.length && str[left] === str[right]) {
      const currentLength = right - left + 1
      if (currentLength > maxLength) {
        start = left
        maxLength = currentLength
      }
      left--
      right++
    }
  }
  for (let i = 0; i < str.length; i++) {
    expandAroundCenter(i, i)
    expandAroundCenter(i, i + 1)
  }
  longestPalindromicOutput.innerHTML = `${str.substring(
    start,
    start + maxLength
  )}`
}

longestPalindromicInput.addEventListener('input', (e) => {
  longestPalindromic(e.target.value)
})

function anagramPairs(input) {
  if (!input) {
    anagramPairsOutput.innerHTML = ''
    return
  }
  let arr = input.split(' ')
  let createObj = {}
  for (const word of arr) {
    const key = word.split('').sort().join('')
    if (!createObj[key]) {
      createObj[key] = []
    }
    createObj[key].push(word)
  }

  const result = []
  for (let key in createObj) {
    if (createObj[key].length > 1) {
      result.push(...createObj[key])
    }
  }
  anagramPairsOutput.innerHTML = result
}

anagramPairsInput.addEventListener('input', (e) => {
  anagramPairs(e.target.value)
})

function withOutRepeatSubString(str) {
  let left = 0
  let maxLen = 0
  let start = 0
  let map = new Map()

  for (let right = 0; right < str.length; right++) {
    if (map.has(str[right]) && map.get(str[right]) >= left) {
      left = map.get(str[right]) + 1
    }

    map.set(str[right], right)

    if (right - left + 1 > maxLen) {
      maxLen = right - left + 1
      start = left
    }
  }
  withOutRepeatSubStrOutput.innerHTML = `${str.substring(
    start,
    start + maxLen
  )}`
}

withOutRepeatSubStrInput.addEventListener('input', (e) => {
  withOutRepeatSubString(e.target.value)
})
