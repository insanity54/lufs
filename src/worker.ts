import Queue from 'yocto-queue';
import { serve } from "bun";
import PocketBase from 'pocketbase';
import env from './env.ts';

const pb = new PocketBase('http://127.0.0.1:8090');




console.log("Hello via Bun!");

const server = serve({
  routes: {
    // ** HTML imports **
    // Bundle & route index.html to "/". This uses HTMLRewriter to scan
    // the HTML for `<script>` and `<link>` tags, runs Bun's JavaScript
    // & CSS bundler on them, transpiles any TypeScript, JSX, and TSX,
    // downlevels CSS with Bun's CSS parser and serves the result.
    "/api/audio": {
      async GET(req) {
        const { channel } = req.params

        const { PB_PASSWORD, PB_USERNAME} = env;
        const authData = await pb.collection('users').authWithPassword(
            PB_USERNAME,
            PB_PASSWORD,
        );
        const record = await pb.collection('audio').create({
            channel,
        });


        queue.enqueue('🦄');
        
        return Response.json(record);
      },
  }
})

const queue = new Queue();



queue.enqueue('🦄');
queue.enqueue('🌈');

console.log(queue.size);
//=> 2

console.log(...queue);
//=> '🦄 🌈'

console.log(queue.dequeue());
//=> '🦄'

console.log(queue.dequeue());
//=> '🌈'