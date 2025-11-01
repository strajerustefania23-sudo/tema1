const textProcessor = (algo, operation, input, options) => {
    // Basic type validation: accept primitive string or String object
    if (!(typeof input === 'string' || input instanceof String)) throw new Error('InvalidType');
    // operation must be a primitive boolean
    if (typeof operation !== 'boolean') throw new Error('InvalidType');

    // Normalize String objects to primitive string
    if (input instanceof String) input = input.valueOf();

    // Empty input -> return empty string for any algorithm
    if (input === '') return '';

    // Helper: Caesar cipher
    const caesar = (encrypt, text, opts) => {
        if (!opts || typeof opts.shift !== 'number') throw new Error('InvalidInput');

        // Only letters and spaces allowed
        if (!/^[A-Za-z ]+$/.test(text)) throw new Error('InvalidInput');

        const shift = ((opts.shift % 26) + 26) % 26;

        const shiftChar = (ch, s, base) => String.fromCharCode(((ch.charCodeAt(0) - base + s + 26) % 26) + base);

        let result = '';
        for (const ch of text) {
            if (ch === ' ') {
                result += ch;
                continue;
            }
            if (ch >= 'A' && ch <= 'Z') {
                result += shiftChar(ch, encrypt ? shift : -shift, 'A'.charCodeAt(0));
            } else if (ch >= 'a' && ch <= 'z') {
                result += shiftChar(ch, encrypt ? shift : -shift, 'a'.charCodeAt(0));
            } else {
                // any other character already filtered above, but keep safe
                throw new Error('InvalidInput');
            }
        }
        return result;
    };

    // Helper: RLE compress
    const rleCompress = (text) => {
        // Only uppercase letters allowed for this RLE implementation
        if (!/^[A-Z]+$/.test(text)) throw new Error('InvalidInput');

        let result = '';
        let i = 0;
        while (i < text.length) {
            const ch = text[i];
            let count = 1;
            i++;
            while (i < text.length && text[i] === ch) {
                count++;
                i++;
            }
            result += `${count}${ch}`;
        }
        return result;
    };

    // Helper: RLE decompress
    const rleDecompress = (text) => {
        // If text contains no digits, assume it's already decompressed
        if (!/\d/.test(text)) {
            // validate it's only uppercase letters
            if (!/^[A-Z]+$/.test(text)) throw new Error('InvalidInput');
            return text;
        }

        // Validate strict pattern: one or more (number)+(letter) pairs
        if (!/^(?:\d+[A-Z])+$/.test(text)) throw new Error('InvalidInput');

        let result = '';
        const re = /(\d+)([A-Z])/g;
        let m;
        while ((m = re.exec(text)) !== null) {
            const count = parseInt(m[1], 10);
            const ch = m[2];
            result += ch.repeat(count);
        }
        return result;
    };

    // Route by algorithm
    if (algo === 'caesar') {
        return caesar(operation, input, options);
    } else if (algo === 'rle') {
        // For RLE we expect uppercase letters only per tests
        return operation ? rleCompress(input) : rleDecompress(input);
    } else {
        throw new Error('InvalidInput');
    }
}

module.exports = {
    textProcessor
}