import "./App.css";

function App() {
  return (
    <div className="container bg-slate-600 flex flex-col justify-start items-center gap-5 w-screen h-max pt-6">
      <div class="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md flex items-center space-x-4">
        <div class="flex-shrink-0">
          <img
            class="h-12 w-12"
            src="/images/chatlogo.svg"
            alt="ChitChat Logo"
          />
        </div>
        <div>
          <div class="text-xl font-medium text-black">ChitChat</div>
          <p class="text-gray-500">You have a new message!</p>
        </div>
      </div>
      <div class="py-8 px-8 max-w-sm mx-auto bg-white rounded-xl shadow-lg space-y-2 sm:py-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-6">
        <img
          class="block mx-auto h-24 rounded-full sm:mx-0 sm:shrink-0"
          src="/images/chatlogo.svg"
          alt="Woman's Face"
        />
        <div class="text-center space-y-2 sm:text-left">
          <div class="space-y-0.5">
            <p class="text-lg text-black font-semibold">Erin Lindford</p>
            <p class="text-slate-500 font-medium">Product Engineer</p>
          </div>
          <button class="px-4 py-1 text-sm text-purple-600 font-semibold rounded-full border border-purple-200 hover:text-white hover:bg-purple-600 hover:border-transparent focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2">
            Message
          </button>
        </div>
      </div>
      <button className="bg-sky-500 hover:bg-sky-700 text-white py-2 px-4 rounded-full font-medium">
        Save changes
      </button>
      <form>
        <label class="block">
          <span class="block text-sm font-medium text-slate-700">Username</span>
          <input
            type="text"
            value="tbone"
            disabled
            class="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
      focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500
      disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none
      invalid:border-pink-500 invalid:text-pink-600
      focus:invalid:border-pink-500 focus:invalid:ring-pink-500
    "
          />
        </label>
        <label class="block">
          <span class="block text-sm font-medium text-slate-700">Email</span>
          <input
            type="email"
            value="tbone@gmail.com"
            disabled
            class="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
      focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500
      disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none
      invalid:border-pink-500 invalid:text-pink-600
      focus:invalid:border-pink-500 focus:invalid:ring-pink-500
    "
          />
        </label>
        <label class="block">
          <span class="block text-sm font-medium text-slate-700">Password</span>
          <input
            type="password"
            value="tbone"
            disabled
            class="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
      focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500
      disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none
      invalid:border-pink-500 invalid:text-pink-600
      focus:invalid:border-pink-500 focus:invalid:ring-pink-500
    "
          />
        </label>
      </form>
      <fieldset>
        <legend>Today</legend>
        <div>
          <label className="peer">
            <input type="checkbox" name="todo[1]" checked />
            Create a to do list
          </label>
          {/* <svg className="peer-has[:checked]:hidden"></svg> */}
        </div>
        <div>
          <label className="peer">
            <input type="checkbox" name="todo[1]" checked />
            Create a to do list
          </label>
          {/* <svg className="peer-has[:checked]:hidden"></svg> */}
        </div>
        <div>
          <label className="peer">
            <input type="checkbox" name="todo[1]" checked />
            Create a to do list
          </label>
          {/* <svg className="peer-has[:checked]:hidden"></svg> */}
        </div>
      </fieldset>
      <iframe
        className="w-1/2 aspect-video md:aspect-square lg:aspect-[4/3]"
        // width="560"
        // height="315"
        src="https://www.youtube.com/embed/A7sQ3IzDKvU?si=ymd97LI4wth5bhXw"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
    </div>
  );
}

export default App;
