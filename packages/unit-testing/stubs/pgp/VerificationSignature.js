define(['./KeyId'], function(KeyId) {
  /**
   *
   * @protected
   * @constructor
   */
  function VerificationSignature() {
    /**
     * @type {KeyId}
     */
    this.keyId = undefined;

    /**
     * @type {Date}
     */
    this.dateSigned = undefined;

    /**
     * @type {boolean}
     */
    this.verified = undefined;

    /**
     * @type {string[]}
     */
    this.problems = undefined;
  }

  return new VerificationSignature();
});
