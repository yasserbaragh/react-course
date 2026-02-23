export function fetchData() {
    fetch(api)
      .then((res) => res.json())
      .then((data) => {
        return data
      })
      .catch((err) => {
        console.error('Error fetching posts', err)
        return err
      })
  }