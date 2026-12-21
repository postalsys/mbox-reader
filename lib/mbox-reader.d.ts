/// <reference types="node" />

import { Readable, Transform } from 'stream';

export interface MboxReaderOptions {
    /**
     * The input is gzip compressed (eg. gmail-takeout.mbox.gz). Default is false.
     */
    gz?: boolean;
}

export interface MboxMessage {
    /**
     * The sender address from the "From " separator line
     */
    returnPath: string;
    /**
     * The time from the "From " separator line, or false when it could not be parsed
     */
    time: Date | false;
    /**
     * The RFC822 formatted message
     */
    content: Buffer;
    /**
     * Header values by lowercase header key, one entry per header line, without the key prefix
     */
    headers: Map<string, string[]>;
    /**
     * IMAP compatible flags derived from the Status and X-Status headers
     */
    flags: string[];
    /**
     * Gmail labels (mailbox names) from the X-Gmail-Labels headers
     */
    labels: string[];
    /**
     * Bytes of input consumed so far (compressed bytes are not counted, the decompressed ones are)
     */
    readSize: number;
}

/**
 * Reads messages from an mbox stream, yielding them one by one
 */
export function mboxReader(sourceStream: Readable | NodeJS.ReadableStream, options?: MboxReaderOptions): AsyncGenerator<MboxMessage, void, undefined>;

/**
 * An object produced by the MboxReader transform stream. Call next() once the message has
 * been handled to let the stream continue
 */
export interface MboxReaderEntry {
    returnPath: string;
    time: Date | false;
    content: Buffer;
    headers: Map<string, string[]>;
    flags: Set<string>;
    labels: Set<string>;
    next: () => void;
}

/**
 * The transform stream behind mboxReader(): takes raw mbox bytes and emits MboxReaderEntry objects
 */
export class MboxReader extends Transform {
    constructor();
    /**
     * Bytes written to the stream so far
     */
    readSize: number;
}
