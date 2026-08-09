/*

1. It's more like a place in which requests being put in a line and take turns checking the main thread and go to execute, it helps NodeJs cuz of it's being single Thread


2.It takes asynchronous function that need time ( readfile , get data from db etc) and make it just wait there freeing the main thread to other synchronous function execute


3. the main thread give asynchronous operation to libuv to get executed there and then run the callback function into the main thread again


4.the call stack only execute 1 function or segment of code at a time.
the event stack tend to be more like  the call stack but with some sort of line of functions waiting to be executed in order
the event loop can run multiple function at the same  exact time



5.it's a place where nodejs execute multiple asynchronous function in parallel , it mostly  depend  on ur hardwares and u Must set it before you start ur server or program


6.


 */