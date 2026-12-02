<script lang="ts">
	import siteMetaData from '#lib/siteMetaData';
</script>

<div class="md:w-1/3 p-0 md:p-2 md:flex md:justify-center">
	<div class="md:fixed">
		<div class="md:block flex justify-center items-center">
			<img
				src={siteMetaData.author_image}
				loading="lazy"
				alt="Portrait of Matt Johnson"
				class="shadow-xl md:h-60 md:w-60 h-40 w-40 rounded-full"
			/>
			<div class="mb-2 mx-7 mt-4 justify-center items-center">
				<h1 class="md:text-3xl text-2xl text-gray-800 font-bold dark:text-blue-100 text-left">
					{siteMetaData.author}
				</h1>
				<div class="md:text-lg text-gray-600 dark:text-blue-100">
					{siteMetaData.slogan}
				</div>
				<a href="mailto:m@tthewjohnson.com" class="text-gray-600 md:hidden mt-1 dark:text-blue-100">
					{siteMetaData.email}
				</a>
			</div>
		</div>

		<div class="mx-7 hidden md:block">
			<div class="my-2 text-gray-600 flex dark:text-blue-100">
				<img src="/icon/mail.svg" class="pr-2 w-8" alt="Email" />
				<a href="mailto:m@tthewjohnson.com">{siteMetaData.email}</a>
			</div>
			<div class="my-2 text-gray-600 flex dark:text-blue-100">
				<img src="/icon/linkeding.svg" class="pr-2 w-8" alt="LinkedIn" />
				<a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/codingjohnson/">
					LinkedIn
				</a>
			</div>
			<div class="my-2 text-gray-600 flex dark:text-blue-100">
				<img src="/icon/github_new.svg" class="pr-2 w-8" alt="GitHub" />
				<a target="_blank" rel="noreferrer" href="https://github.com/engineeringstuff">
					@engineeringstuff
				</a>
			</div>
		</div>
	</div>
</div>
