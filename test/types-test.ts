// Type-checked by `npm test` (tsc --noEmit), never run: it pins the shapes the declarations promise
import { createReadStream } from 'fs';
import { mboxReader, MboxReader, MboxMessage, MboxReaderEntry } from '..';

async function consume(): Promise<void> {
    for await (const message of mboxReader(createReadStream('mail.mbox.gz'), { gz: true })) {
        const m: MboxMessage = message;
        const from: string = m.returnPath;
        const time: Date | false = m.time;
        const content: Buffer = m.content;
        const subject: string[] | undefined = m.headers.get('subject');
        const flags: string[] = m.flags;
        const labels: string[] = m.labels;
        const readSize: number = m.readSize;
        void [from, time, content, subject, flags, labels, readSize];
    }

    // options are optional, and process.stdin is accepted as the README example uses it
    for await (const message of mboxReader(process.stdin)) {
        void message;
    }

    // @ts-expect-error a web ReadableStream is not a Node stream
    mboxReader(new ReadableStream());
}

const reader = new MboxReader();
reader.on('data', (entry: MboxReaderEntry) => {
    const seen: boolean = entry.flags.has('\\Seen');
    void seen;
    entry.next();
});
const size: number = reader.readSize;
void [consume, size];
