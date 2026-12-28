window.__ModuleLoader__.load({
  id: 'dshm-optional-entry-fail-alpha3',
  factory() {
    return {
      name: 'dshm-optional-entry-fail-alpha3-optional-proxy',
      apply() {
        throw new Error('[dshm-optional-entry-fail-alpha3] intentional optional-entry activation failure (negative control)')
      },
    }
  },
})
