const TARGET = 'https://nor.the-rn.info/rm_ation'

export default {
  async fetch(request) {
    const url = new URL(request.url)
    return Response.redirect(`${TARGET}${url.pathname}${url.search}`, 301)
  },
}
