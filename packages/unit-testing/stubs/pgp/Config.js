define([], function() {
  /**
   *
   * @protected
   * @constructor
   */
  function Config() {
    /**
      * @type {boolean}
      */
    this.allowInsecureDecryptionWithSigningKeys = undefined;

    /**
      * @type {boolean}
      */
    this.allowMessagesWithoutIntegrityProtection = undefined;

    /**
      * @type {boolean}
      */
    this.useRelaxedSignatureParsing = undefined;
  }

  return new Config();
});
