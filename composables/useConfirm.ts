export const useConfirm = () => {
  const confirmDialog = inject<any>('confirmDialog')

  const confirm = async (
    optionsOrMessage:
      | string
      | {
          title?: string
          message?: string
          confirmText?: string
          cancelText?: string
        } = {}
  ): Promise<boolean> => {
    const options =
      typeof optionsOrMessage === 'string'
        ? { message: optionsOrMessage }
        : optionsOrMessage

    if (!confirmDialog?.value) {
      return window.confirm(options.message || 'Are you sure?')
    }

    return await confirmDialog.value.show(options)
  }

  return { confirm }
}
