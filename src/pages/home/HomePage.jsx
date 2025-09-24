function HomePage() {
  return (
    <div class="flex flex-col min-h-screen start-screen font-roboto">
      <div className="flex flex-col md:flex-row justify-center items-center p-10 gap-10">
        <div className="md:w-2/5 space-y-5">
          <h1 className="text-5xl font-pixel uppercase text-center md:text-left">
            Welcome to the Pokeguess
          </h1>
          <p className="text-lg">
            A place where you can enjoy playing and testing your knowledge about
            pokemon. This is the first version of the website, the content will
            be improved in the future.
          </p>
        </div>
        <div className=" md:w-3/5">
          <img
            src="https://images7.alphacoders.com/592/thumb-1920-592678.jpg"
            alt="Pokemon"
            className="opacity-70  "
          />
        </div>
      </div>

      <div>Content</div>
    </div>
  );
}

export default HomePage;
