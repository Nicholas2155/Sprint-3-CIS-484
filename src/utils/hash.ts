// Simple MD5 hash implementation for browser
// Note: This is NOT cryptographically secure. For production, use bcrypt on the server side.

export function md5(str: string): string {
  // Simple MD5 implementation for browser
  // This is a basic implementation - for production use a proper library or server-side hashing
  
  function rotateLeft(value: number, shift: number): number {
    return (value << shift) | (value >>> (32 - shift));
  }

  function addUnsigned(x: number, y: number): number {
    const lsw = (x & 0xFFFF) + (y & 0xFFFF);
    const msw = (x >> 16) + (y >> 16) + (lsw >> 16);
    return (msw << 16) | (lsw & 0xFFFF);
  }

  function md5F(x: number, y: number, z: number): number {
    return (x & y) | ((~x) & z);
  }

  function md5G(x: number, y: number, z: number): number {
    return (x & z) | (y & (~z));
  }

  function md5H(x: number, y: number, z: number): number {
    return x ^ y ^ z;
  }

  function md5I(x: number, y: number, z: number): number {
    return y ^ (x | (~z));
  }

  function md5FF(a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number {
    a = addUnsigned(a, addUnsigned(addUnsigned(md5F(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }

  function md5GG(a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number {
    a = addUnsigned(a, addUnsigned(addUnsigned(md5G(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }

  function md5HH(a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number {
    a = addUnsigned(a, addUnsigned(addUnsigned(md5H(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }

  function md5II(a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number {
    a = addUnsigned(a, addUnsigned(addUnsigned(md5I(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }

  function convertToWordArray(str: string): number[] {
    const wordArray: number[] = [];
    const strLen = str.length;
    for (let i = 0; i < strLen - 3; i += 4) {
      const j = str.charCodeAt(i) |
        (str.charCodeAt(i + 1) << 8) |
        (str.charCodeAt(i + 2) << 16) |
        (str.charCodeAt(i + 3) << 24);
      wordArray.push(j);
    }

    switch (strLen % 4) {
      case 0:
        wordArray.push(0x080000000);
        break;
      case 1:
        wordArray.push(str.charCodeAt(strLen - 1) | 0x08000);
        break;
      case 2:
        wordArray.push(str.charCodeAt(strLen - 2) | (str.charCodeAt(strLen - 1) << 8) | 0x0800000);
        break;
      case 3:
        wordArray.push(str.charCodeAt(strLen - 3) | (str.charCodeAt(strLen - 2) << 8) | (str.charCodeAt(strLen - 1) << 16) | 0x80000000);
        break;
    }

    wordArray.push((strLen << 3) >>> 0);
    wordArray.push((strLen >>> 29));
    return wordArray;
  }

  function wordToHex(value: number): string {
    let hex = '';
    for (let i = 0; i <= 3; i++) {
      const byte = (value >>> (i * 8)) & 0xFF;
      hex += ('0' + byte.toString(16)).slice(-2);
    }
    return hex;
  }

  function utf8Encode(str: string): string {
    return unescape(encodeURIComponent(str));
  }

  const x = convertToWordArray(utf8Encode(str));
  let a = 0x67452301;
  let b = 0xEFCDAB89;
  let c = 0x98BADCFE;
  let d = 0x10325476;

  const S11 = 7, S12 = 12, S13 = 17, S14 = 22;
  const S21 = 5, S22 = 9, S23 = 14, S24 = 20;
  const S31 = 4, S32 = 11, S33 = 16, S34 = 23;
  const S41 = 6, S42 = 10, S43 = 15, S44 = 21;

  for (let k = 0; k < x.length; k += 16) {
    const AA = a, BB = b, CC = c, DD = d;

    a = md5FF(a, b, c, d, x[k + 0], S11, 0xD76AA478);
    d = md5FF(d, a, b, c, x[k + 1], S12, 0xE8C7B756);
    c = md5FF(c, d, a, b, x[k + 2], S13, 0x242070DB);
    b = md5FF(b, c, d, a, x[k + 3], S14, 0xC1BDCEEE);
    a = md5FF(a, b, c, d, x[k + 4], S11, 0xF57C0FAF);
    d = md5FF(d, a, b, c, x[k + 5], S12, 0x4787C62A);
    c = md5FF(c, d, a, b, x[k + 6], S13, 0xA8304613);
    b = md5FF(b, c, d, a, x[k + 7], S14, 0xFD469501);
    a = md5FF(a, b, c, d, x[k + 8], S11, 0x698098D8);
    d = md5FF(d, a, b, c, x[k + 9], S12, 0x8B44F7AF);
    c = md5FF(c, d, a, b, x[k + 10], S13, 0xFFFF5BB1);
    b = md5FF(b, c, d, a, x[k + 11], S14, 0x895CD7BE);
    a = md5FF(a, b, c, d, x[k + 12], S11, 0x6B901122);
    d = md5FF(d, a, b, c, x[k + 13], S12, 0xFD987193);
    c = md5FF(c, d, a, b, x[k + 14], S13, 0xA679438E);
    b = md5FF(b, c, d, a, x[k + 15], S14, 0x49B40821);

    a = md5GG(a, b, c, d, x[k + 1], S21, 0xF61E2562);
    d = md5GG(d, a, b, c, x[k + 6], S22, 0xC040B340);
    c = md5GG(c, d, a, b, x[k + 11], S23, 0x265E5A51);
    b = md5GG(b, c, d, a, x[k + 0], S24, 0xE9B6C7AA);
    a = md5GG(a, b, c, d, x[k + 5], S21, 0xD62F105D);
    d = md5GG(d, a, b, c, x[k + 10], S22, 0x2441453);
    c = md5GG(c, d, a, b, x[k + 15], S23, 0xD8A1E681);
    b = md5GG(b, c, d, a, x[k + 4], S24, 0xE7D3FBC8);
    a = md5GG(a, b, c, d, x[k + 9], S21, 0x21E1CDE6);
    d = md5GG(d, a, b, c, x[k + 14], S22, 0xC33707D6);
    c = md5GG(c, d, a, b, x[k + 3], S23, 0xF4D50D87);
    b = md5GG(b, c, d, a, x[k + 8], S24, 0x455A14ED);
    a = md5GG(a, b, c, d, x[k + 13], S21, 0xA9E3E905);
    d = md5GG(d, a, b, c, x[k + 2], S22, 0xFCEFA3F8);
    c = md5GG(c, d, a, b, x[k + 7], S23, 0x676F02D9);
    b = md5GG(b, c, d, a, x[k + 12], S24, 0x8D2A4C8A);

    a = md5HH(a, b, c, d, x[k + 5], S31, 0xFFFA3942);
    d = md5HH(d, a, b, c, x[k + 8], S32, 0x8771F681);
    c = md5HH(c, d, a, b, x[k + 11], S33, 0x6D9D6122);
    b = md5HH(b, c, d, a, x[k + 14], S34, 0xFDE5380C);
    a = md5HH(a, b, c, d, x[k + 1], S31, 0xA4BEEA44);
    d = md5HH(d, a, b, c, x[k + 4], S32, 0x4BDECFA9);
    c = md5HH(c, d, a, b, x[k + 7], S33, 0xF6BB4B60);
    b = md5HH(b, c, d, a, x[k + 10], S34, 0xBEBFBC70);
    a = md5HH(a, b, c, d, x[k + 13], S31, 0x289B7EC6);
    d = md5HH(d, a, b, c, x[k + 0], S32, 0xEAA127FA);
    c = md5HH(c, d, a, b, x[k + 3], S33, 0xD4EF3085);
    b = md5HH(b, c, d, a, x[k + 6], S34, 0x4881D05);
    a = md5HH(a, b, c, d, x[k + 9], S31, 0xD9D4D039);
    d = md5HH(d, a, b, c, x[k + 12], S32, 0xE6DB99E5);
    c = md5HH(c, d, a, b, x[k + 15], S33, 0x1FA27CF8);
    b = md5HH(b, c, d, a, x[k + 2], S34, 0xC4AC5665);

    a = md5II(a, b, c, d, x[k + 0], S41, 0xF4292244);
    d = md5II(d, a, b, c, x[k + 7], S42, 0x432AFF97);
    c = md5II(c, d, a, b, x[k + 14], S43, 0xAB9423A7);
    b = md5II(b, c, d, a, x[k + 5], S44, 0xFC93A039);
    a = md5II(a, b, c, d, x[k + 12], S41, 0x655B59C3);
    d = md5II(d, a, b, c, x[k + 3], S42, 0x8F0CCC92);
    c = md5II(c, d, a, b, x[k + 10], S43, 0xFFEFF47D);
    b = md5II(b, c, d, a, x[k + 1], S44, 0x85845DD1);
    a = md5II(a, b, c, d, x[k + 8], S41, 0x6FA87E4F);
    d = md5II(d, a, b, c, x[k + 15], S42, 0xFE2CE6E0);
    c = md5II(c, d, a, b, x[k + 6], S43, 0xA3014314);
    b = md5II(b, c, d, a, x[k + 13], S44, 0x4E0811A1);
    a = md5II(a, b, c, d, x[k + 4], S41, 0xF7537E82);
    d = md5II(d, a, b, c, x[k + 11], S42, 0xBD3AF235);
    c = md5II(c, d, a, b, x[k + 2], S43, 0x2AD7D2BB);
    b = md5II(b, c, d, a, x[k + 9], S44, 0xEB86D391);

    a = addUnsigned(a, AA);
    b = addUnsigned(b, BB);
    c = addUnsigned(c, CC);
    d = addUnsigned(d, DD);
  }

  return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase();
}
